import { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  BookMarked,
  CalendarDays,
  CalendarPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Eye,
  EyeOff,
  Flame,
  GraduationCap,
  Settings,
  Sparkles,
  Timer,
} from 'lucide-react';
import { MockTimerModal } from './components/MockTimerModal';
import { MistakeVaultView } from './components/MistakeVaultView';
import { RoadmapView } from './components/RoadmapView';
import { SettingsModal } from './components/SettingsModal';
import { TaskCard } from './components/TaskCard';
import { TickNoteModal } from './components/TickNoteModal';
import { ALL_BLOCKS, EXAMS, SCHEDULE_DAYS, SUBJECT_META } from './data/schedule';
import type { AppPersistedState, MistakeEntry, ReminderSettings, SessionPeriod, TaskBlock } from './types';
import { downloadIcsFile } from './utils/ics';
import { playChime, showBrowserNotification } from './utils/notifications';
import { loadPersistedState, savePersistedState } from './utils/storage';
import { blockEndMs, blockStartMs, formatDuration, getLiveStateForToday, toLocalDateStr } from './utils/time';

type ActiveTab = 'today' | 'roadmap' | 'vault';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const SESSION_LABELS: Record<SessionPeriod, { title: string; range: string }> = {
  morning: { title: 'Buổi Sáng', range: '05h30 – 11h30' },
  afternoon: { title: 'Trưa & Chiều', range: '11h30 – 18h00' },
  evening: { title: 'Buổi Tối', range: '18h00 – 22h30' },
};

export function App() {
  const [state, setState] = useState<AppPersistedState>(() => loadPersistedState());
  const [nowMs, setNowMs] = useState(() => Date.now());
  const todayStr = toLocalDateStr(new Date(nowMs));

  const initialDate = useMemo(() => {
    const exact = SCHEDULE_DAYS.find((d) => d.date === todayStr);
    if (exact) return exact.date;
    if (todayStr < SCHEDULE_DAYS[0].date) return SCHEDULE_DAYS[0].date;
    return SCHEDULE_DAYS[SCHEDULE_DAYS.length - 1].date;
  }, [todayStr]);

  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [activeTab, setActiveTab] = useState<ActiveTab>('today');
  const [timerBlock, setTimerBlock] = useState<TaskBlock | null>(null);
  const [noteBlock, setNoteBlock] = useState<TaskBlock | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [activeToast, setActiveToast] = useState<{ block: TaskBlock; message: string } | null>(null);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  // Persist every state change
  useEffect(() => {
    savePersistedState(state);
  }, [state]);

  // Capture PWA install prompt
  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // 1-second clock tick for live progress & countdown
  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Reminder engine: checks every 15s if any pending block is about to start or just started
  useEffect(() => {
    const checkReminders = () => {
      const now = Date.now();
      const todayKey = toLocalDateStr(new Date(now));
      const todaySchedule = SCHEDULE_DAYS.find((d) => d.date === todayKey);
      if (!todaySchedule) return;

      const remindMs = state.settings.remindBeforeMinutes * 60_000;
      const newKeys: string[] = [];
      let triggered: { block: TaskBlock; message: string; urgent: boolean } | null = null;

      for (const b of todaySchedule.blocks) {
        if (!state.settings.notifyCategories[b.subject]) continue;
        const taskStatus = state.tasks[b.id]?.status ?? 'pending';
        if (taskStatus !== 'pending') continue;

        const start = blockStartMs(b);

        // Pre-reminder
        if (remindMs > 0) {
          const preKey = `${b.id}_pre_${state.settings.remindBeforeMinutes}`;
          if (now >= start - remindMs && now < start && !state.notifiedKeys.includes(preKey)) {
            newKeys.push(preKey);
            triggered = {
              block: b,
              message: `Còn ${state.settings.remindBeforeMinutes} phút nữa (${b.startTime}): ${b.title}`,
              urgent: Boolean(b.isExam),
            };
          }
        }

        // Exact start reminder (within 2 minutes window)
        const startKey = `${b.id}_start`;
        if (now >= start && now < start + 120_000 && !state.notifiedKeys.includes(startKey)) {
          newKeys.push(startKey);
          triggered = {
            block: b,
            message: `Đến giờ (${b.startTime}–${b.endTime}): ${b.title}`,
            urgent: Boolean(b.isExam),
          };
        }
      }

      if (newKeys.length > 0) {
        setState((prev) => ({
          ...prev,
          notifiedKeys: [...prev.notifiedKeys, ...newKeys].slice(-500),
        }));
      }

      if (triggered) {
        setActiveToast({ block: triggered.block, message: triggered.message });
        if (state.settings.soundEnabled) {
          playChime(triggered.urgent);
        }
        if (state.settings.browserNotifications) {
          showBrowserNotification(
            `${SUBJECT_META[triggered.block.subject].label} — Lịch Ôn Thi HK1`,
            triggered.message,
            triggered.block.id
          );
        }
      }
    };

    checkReminders();
    const id = window.setInterval(checkReminders, 15_000);
    return () => window.clearInterval(id);
  }, [state.settings, state.tasks, state.notifiedKeys]);

  const currentDayIndex = SCHEDULE_DAYS.findIndex((d) => d.date === selectedDate);
  const selectedDay = SCHEDULE_DAYS[currentDayIndex >= 0 ? currentDayIndex : 0];

  const todayBlocks = useMemo(() => {
    const day = SCHEDULE_DAYS.find((d) => d.date === todayStr);
    return day?.blocks ?? [];
  }, [todayStr]);

  const { currentBlock, nextBlock } = useMemo(
    () => getLiveStateForToday(todayBlocks, nowMs, state.tasks),
    [todayBlocks, nowMs, state.tasks]
  );

  // Nearest upcoming exam countdown
  const nextExam = useMemo(() => {
    for (const exam of EXAMS) {
      const examTime = new Date(`${exam.date}T${exam.startTime}:00+07:00`).getTime();
      if (examTime > nowMs) {
        return { exam, remainingMs: examTime - nowMs };
      }
    }
    return null;
  }, [nowMs]);

  const postponedCount = useMemo(
    () => Object.values(state.tasks).filter((t) => t.status === 'postponed').length,
    [state.tasks]
  );
  const unresolvedMistakesCount = useMemo(
    () => state.mistakes.filter((m) => !m.resolved).length,
    [state.mistakes]
  );

  // Handlers
  const toggleTaskDone = (block: TaskBlock) => {
    const current = state.tasks[block.id];
    const isCurrentlyDone = current?.status === 'done';

    // If ticking a mock test or mistake review for the first time, open note modal directly!
    if (!isCurrentlyDone && (block.isMockTest || block.isMistakeReview) && !current?.note && !current?.score) {
      setNoteBlock(block);
      return;
    }

    setState((prev) => ({
      ...prev,
      tasks: {
        ...prev.tasks,
        [block.id]: {
          ...prev.tasks[block.id],
          status: isCurrentlyDone ? 'pending' : 'done',
          completedAt: isCurrentlyDone ? undefined : new Date().toISOString(),
        },
      },
    }));
  };

  const handleSaveTaskNote = (
    block: TaskBlock,
    payload: { markDone: boolean; score: string; note: string; addToMistakeVault: boolean }
  ) => {
    setState((prev) => {
      const nextMistakes = [...prev.mistakes];
      if (payload.addToMistakeVault && (block.relatedExam || block.subject === 'ENGLISH')) {
        const subject = (block.relatedExam ?? 'ENGLISH') as MistakeEntry['subject'];
        const existingIdx = nextMistakes.findIndex((m) => m.taskId === block.id);
        const entry: MistakeEntry = {
          id: existingIdx >= 0 ? nextMistakes[existingIdx].id : `m_${block.id}_${Date.now()}`,
          subject,
          taskId: block.id,
          date: block.date,
          title: block.title,
          score: payload.score || undefined,
          content: payload.note || `Hoàn thành với kết quả: ${payload.score}`,
          createdAt: new Date().toISOString(),
          resolved: false,
        };
        if (existingIdx >= 0) {
          nextMistakes[existingIdx] = entry;
        } else {
          nextMistakes.unshift(entry);
        }
      }

      return {
        ...prev,
        tasks: {
          ...prev.tasks,
          [block.id]: {
            ...prev.tasks[block.id],
            status: payload.markDone ? 'done' : prev.tasks[block.id]?.status ?? 'pending',
            completedAt: payload.markDone ? new Date().toISOString() : prev.tasks[block.id]?.completedAt,
            score: payload.score || undefined,
            note: payload.note || undefined,
          },
        },
        mistakes: nextMistakes,
      };
    });
  };

  const handlePostponeTask = (block: TaskBlock) => {
    setState((prev) => {
      const cur = prev.tasks[block.id]?.status ?? 'pending';
      const nextStatus = cur === 'postponed' ? 'pending' : 'postponed';
      return {
        ...prev,
        tasks: {
          ...prev.tasks,
          [block.id]: {
            ...prev.tasks[block.id],
            status: nextStatus,
          },
        },
      };
    });
  };

  const handleCompleteFromTimer = (block: TaskBlock) => {
    if (block.isMockTest || block.isMistakeReview) {
      setNoteBlock(block);
      return;
    }
    setState((prev) => ({
      ...prev,
      tasks: {
        ...prev.tasks,
        [block.id]: {
          ...prev.tasks[block.id],
          status: 'done',
          completedAt: new Date().toISOString(),
        },
      },
    }));
  };

  const visibleBlocks = useMemo(() => {
    return selectedDay.blocks.filter((b) => {
      if (currentBlock && b.id === currentBlock.id) return false;
      if (state.settings.hideRoutine && b.subject === 'ROUTINE') return false;
      return true;
    });
  }, [selectedDay, state.settings.hideRoutine, currentBlock]);

  const overallStudyBlocks = ALL_BLOCKS.filter((b) => b.subject !== 'ROUTINE');
  const overallDone = overallStudyBlocks.filter((b) => state.tasks[b.id]?.status === 'done').length;

  const handleInstallPwa = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 text-white shadow-lg shadow-indigo-500/20">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white sm:text-base">
                Lịch Ôn Thi
              </h1>
              <p className="text-[11px] text-slate-400">
                Tiến độ:{' '}
                <strong className="text-emerald-400">
                  {overallDone}/{overallStudyBlocks.length}
                </strong>{' '}
                việc
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {nextExam && (
              <div className="hidden items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-950/30 px-3 py-1.5 text-xs md:flex">
                <Flame className="h-4 w-4 text-rose-400" />
                <span className="text-slate-300">
                  Thi <strong className="text-white">{nextExam.exam.shortName}</strong> ({nextExam.exam.room}):{' '}
                  <strong className="font-mono text-rose-300">{formatDuration(nextExam.remainingMs)}</strong>
                </span>
              </div>
            )}

            {installPrompt && (
              <button
                onClick={handleInstallPwa}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
              >
                <Download className="h-3.5 w-3.5" />
                Cài App
              </button>
            )}

            <button
              onClick={() =>
                downloadIcsFile(
                  ALL_BLOCKS,
                  state.settings.notifyCategories,
                  state.settings.remindBeforeMinutes
                )
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25"
              title="Xuất file lịch .ics để thêm vào Google Calendar / Điện thoại"
            >
              <CalendarPlus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Xuất Google Calendar</span>
              <span className="sm:hidden">.ICS</span>
            </button>

            <button
              onClick={() => setSettingsOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800"
            >
              <Settings className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Nhắc nhở & Sao lưu</span>
            </button>
          </div>
        </div>

        {/* Nav Tabs + Compact Day Controls */}
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 pb-2.5">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('today')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === 'today'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              Lịch Theo Ngày
            </button>

            <button
              onClick={() => setActiveTab('roadmap')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === 'roadmap'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5" />
              Lộ Trình 36 Ngày
            </button>

            <button
              onClick={() => setActiveTab('vault')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === 'vault'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <BookMarked className="h-3.5 w-3.5" />
              Tiến Độ & Lỗi Sai
              {(postponedCount > 0 || unresolvedMistakesCount > 0) && (
                <span className="ml-1 rounded-full bg-amber-500/25 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                  {postponedCount + unresolvedMistakesCount}
                </span>
              )}
            </button>
          </div>

          {activeTab === 'today' && (
            <div className="flex items-center gap-1.5 text-xs">
              <button
                onClick={() =>
                  currentDayIndex > 0 && setSelectedDate(SCHEDULE_DAYS[currentDayIndex - 1].date)
                }
                disabled={currentDayIndex <= 0}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-900 hover:text-white disabled:opacity-30"
                title="Ngày trước"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-[68px] text-center font-semibold text-slate-200">
                {selectedDay.dayLabel}
              </span>
              <button
                onClick={() =>
                  currentDayIndex < SCHEDULE_DAYS.length - 1 &&
                  setSelectedDate(SCHEDULE_DAYS[currentDayIndex + 1].date)
                }
                disabled={currentDayIndex >= SCHEDULE_DAYS.length - 1}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-900 hover:text-white disabled:opacity-30"
                title="Ngày sau"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              {selectedDay.date !== todayStr && SCHEDULE_DAYS.some((d) => d.date === todayStr) && (
                <button
                  onClick={() => setSelectedDate(todayStr)}
                  className="ml-1 rounded-lg bg-indigo-500/15 px-2.5 py-1 text-xs font-medium text-indigo-300 hover:bg-indigo-500/25"
                >
                  Hôm nay
                </button>
              )}

              <button
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    settings: { ...prev.settings, hideRoutine: !prev.settings.hideRoutine },
                  }))
                }
                className="ml-1 inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                title={state.settings.hideRoutine ? 'Hiện ăn/ngủ' : 'Ẩn ăn/ngủ'}
              >
                {state.settings.hideRoutine ? (
                  <>
                    <Eye className="h-3.5 w-3.5 text-indigo-400" />
                    <span>Hiện ăn/ngủ</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="h-3.5 w-3.5" />
                    <span>Ẩn ăn/ngủ</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-6">
        {activeTab === 'today' && (
          <div className="space-y-6">
            {/* Live Now / Next Hero Banner */}
            {(currentBlock || nextBlock) && (
              <section className="rounded-2xl border border-indigo-500/40 bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-900 p-5 shadow-xl">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        {currentBlock ? 'Ngay lúc này' : 'Sắp diễn ra hôm nay'}
                      </span>
                      <span className="font-mono text-xs text-slate-300">
                        {new Date(nowMs).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </span>
                    </div>

                    {currentBlock ? (
                      <>
                        <h2 className="text-lg font-bold text-white">{currentBlock.title}</h2>
                        <p className="text-xs text-slate-300">
                          Khung giờ: <strong className="font-mono">{currentBlock.startTime} – {currentBlock.endTime}</strong> • Còn{' '}
                          <strong className="font-mono text-indigo-300">
                            {formatDuration(blockEndMs(currentBlock) - nowMs)}
                          </strong>
                          {nextBlock && (
                            <span className="text-slate-400">
                              {' '}
                              • Tiếp theo ({nextBlock.startTime}): {nextBlock.title}
                            </span>
                          )}
                        </p>
                      </>
                    ) : nextBlock ? (
                      <>
                        <h2 className="text-lg font-bold text-white">{nextBlock.title}</h2>
                        <p className="text-xs text-slate-300">
                          Bắt đầu lúc <strong className="font-mono">{nextBlock.startTime}</strong> (còn{' '}
                          <strong className="font-mono text-indigo-300">
                            {formatDuration(blockStartMs(nextBlock) - nowMs)}
                          </strong>
                          )
                        </p>
                      </>
                    ) : null}
                  </div>

                  {currentBlock && (
                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <button
                        onClick={() => setTimerBlock(currentBlock)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-400/40 bg-indigo-500/20 px-3.5 py-2.5 text-xs font-semibold text-indigo-200 hover:bg-indigo-500/30"
                      >
                        <Timer className="h-4 w-4" />
                        Bấm giờ
                      </button>

                      <button
                        onClick={() => toggleTaskDone(currentBlock)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                          state.tasks[currentBlock.id]?.status === 'done'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-emerald-600 text-white hover:bg-emerald-500'
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {state.tasks[currentBlock.id]?.status === 'done' ? 'Đã xong ✓' : 'Hoàn thành & Tick'}
                      </button>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* 3 Sessions Timeline */}
            <div className="space-y-6">
              {(['morning', 'afternoon', 'evening'] as SessionPeriod[]).map((session) => {
                const sessionBlocks = visibleBlocks.filter((b) => b.session === session);
                if (sessionBlocks.length === 0) return null;
                const info = SESSION_LABELS[session];

                return (
                  <section key={session} className="space-y-3">
                    <div className="flex items-center justify-between px-1">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">
                        {info.title}
                      </h3>
                      <span className="font-mono text-xs text-slate-500">{info.range}</span>
                    </div>

                    <div className="space-y-3">
                      {sessionBlocks.map((block) => (
                        <TaskCard
                          key={block.id}
                          block={block}
                          userState={state.tasks[block.id]}
                          isLive={currentBlock?.id === block.id}
                          isUpcoming={nextBlock?.id === block.id}
                          onToggleDone={toggleTaskDone}
                          onOpenNote={setNoteBlock}
                          onOpenTimer={setTimerBlock}
                          onPostpone={handlePostponeTask}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'roadmap' && (
          <RoadmapView
            selectedDate={selectedDate}
            todayStr={todayStr}
            taskStates={state.tasks}
            onSelectDate={(date) => {
              setSelectedDate(date);
              setActiveTab('today');
            }}
          />
        )}

        {activeTab === 'vault' && (
          <MistakeVaultView
            taskStates={state.tasks}
            mistakes={state.mistakes}
            onAddMistake={(entry) =>
              setState((prev) => ({
                ...prev,
                mistakes: [
                  {
                    ...entry,
                    id: `m_manual_${Date.now()}`,
                    createdAt: new Date().toISOString(),
                    resolved: false,
                  },
                  ...prev.mistakes,
                ],
              }))
            }
            onToggleMistakeResolved={(id) =>
              setState((prev) => ({
                ...prev,
                mistakes: prev.mistakes.map((m) => (m.id === id ? { ...m, resolved: !m.resolved } : m)),
              }))
            }
            onDeleteMistake={(id) =>
              setState((prev) => ({
                ...prev,
                mistakes: prev.mistakes.filter((m) => m.id !== id),
              }))
            }
            onCompletePostponed={(block) => {
              setState((prev) => ({
                ...prev,
                tasks: {
                  ...prev.tasks,
                  [block.id]: {
                    ...prev.tasks[block.id],
                    status: 'done',
                    completedAt: new Date().toISOString(),
                  },
                },
              }));
            }}
            onRestorePostponed={handlePostponeTask}
            onJumpToDay={(date) => {
              setSelectedDate(date);
              setActiveTab('today');
            }}
          />
        )}
      </main>

      {/* In-App Floating Reminder Toast */}
      {activeToast && (
        <div className="fixed bottom-4 right-4 z-40 w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-indigo-500/60 bg-slate-900 p-4 shadow-2xl">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-indigo-500/20 p-2 text-indigo-300">
              <Bell className="h-5 w-5 animate-bounce" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                Nhắc nhở lịch trình
              </p>
              <p className="mt-1 text-sm font-medium text-white">{activeToast.message}</p>
              <div className="mt-3 flex items-center gap-2">
                <button
                  onClick={() => {
                    toggleTaskDone(activeToast.block);
                    setActiveToast(null);
                  }}
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                >
                  Tick xong
                </button>
                <button
                  onClick={() => {
                    setTimerBlock(activeToast.block);
                    setActiveToast(null);
                  }}
                  className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
                >
                  Bấm giờ
                </button>
                <button
                  onClick={() => setActiveToast(null)}
                  className="rounded-lg px-2.5 py-1.5 text-xs text-slate-400 hover:bg-slate-800"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <MockTimerModal
        block={timerBlock}
        onClose={() => setTimerBlock(null)}
        onCompleteTask={handleCompleteFromTimer}
      />

      <TickNoteModal
        block={noteBlock}
        existingState={noteBlock ? state.tasks[noteBlock.id] : undefined}
        onClose={() => setNoteBlock(null)}
        onSave={handleSaveTaskNote}
      />

      <SettingsModal
        open={settingsOpen}
        state={state}
        onClose={() => setSettingsOpen(false)}
        onUpdateSettings={(nextSettings: ReminderSettings) =>
          setState((prev) => ({ ...prev, settings: nextSettings }))
        }
        onImportState={(imported) => setState(imported)}
      />
    </div>
  );
}

export default App;
