import { Check, History, RotateCcw, StickyNote, Timer } from 'lucide-react';
import { SUBJECT_META } from '../data/schedule';
import type { TaskBlock, TaskUserState } from '../types';

interface TaskCardProps {
  block: TaskBlock;
  userState?: TaskUserState;
  isLive?: boolean;
  isUpcoming?: boolean;
  onToggleDone: (block: TaskBlock) => void;
  onOpenNote: (block: TaskBlock) => void;
  onOpenTimer: (block: TaskBlock) => void;
  onPostpone: (block: TaskBlock) => void;
}

export function TaskCard({
  block,
  userState,
  isLive,
  onToggleDone,
  onOpenNote,
  onOpenTimer,
  onPostpone,
}: TaskCardProps) {
  const status = userState?.status ?? 'pending';
  const isDone = status === 'done';
  const isPostponed = status === 'postponed';
  const meta = SUBJECT_META[block.subject];

  return (
    <div
      className={`group relative rounded-2xl border border-l-4 px-4 py-3.5 transition-all ${meta.borderClass} ${
        isLive
          ? 'border-indigo-500/60 bg-indigo-950/30 shadow-lg shadow-indigo-950/30'
          : isDone
            ? 'border-slate-800/70 bg-slate-900/40 opacity-70'
            : isPostponed
              ? 'border-amber-500/30 bg-amber-950/15'
              : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggleDone(block)}
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition ${
            isDone
              ? 'border-emerald-500 bg-emerald-500 text-white'
              : 'border-slate-600 bg-slate-950 text-transparent hover:border-emerald-400'
          }`}
          title={isDone ? 'Bỏ tick hoàn thành' : 'Tick hoàn thành'}
        >
          <Check className="h-4 w-4 stroke-[3]" />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-xs font-semibold text-slate-300">
                {block.startTime} – {block.endTime}
              </span>

              <span className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-[11px] font-medium ${meta.badgeClass}`}>
                {meta.label}
              </span>

              {isLive && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Đang diễn ra
                </span>
              )}

              {isPostponed && (
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/20 px-1.5 py-0.5 text-[11px] font-medium text-amber-300">
                  Cần bù
                </span>
              )}
            </div>

            {/* Compact action icons */}
            <div className="flex shrink-0 items-center gap-1">
              {(block.subject !== 'ROUTINE' || block.isMockTest) && (
                <button
                  onClick={() => onOpenTimer(block)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition ${
                    block.isMockTest
                      ? 'bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-indigo-300'
                  }`}
                  title="Bấm giờ"
                >
                  <Timer className="h-3.5 w-3.5" />
                  {block.isMockTest && <span>Bấm giờ</span>}
                </button>
              )}

              <button
                onClick={() => onOpenNote(block)}
                className={`rounded-lg p-1.5 transition ${
                  userState?.note || userState?.score
                    ? 'text-amber-300 bg-amber-500/15 hover:bg-amber-500/25'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-amber-300'
                }`}
                title="Ghi chú / Lỗi sai"
              >
                <StickyNote className="h-3.5 w-3.5" />
              </button>

              {!block.isExam && (
                <button
                  onClick={() => onPostpone(block)}
                  className={`rounded-lg p-1.5 transition ${
                    isPostponed
                      ? 'text-amber-300 bg-amber-500/15 hover:bg-amber-500/25'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-amber-300'
                  }`}
                  title={isPostponed ? 'Khôi phục về chờ' : 'Dời / Đưa vào Cần bù'}
                >
                  {isPostponed ? <RotateCcw className="h-3.5 w-3.5" /> : <History className="h-3.5 w-3.5" />}
                </button>
              )}
            </div>
          </div>

          <p
            className={`mt-1.5 text-sm font-medium leading-snug ${
              isDone ? 'text-slate-400 line-through' : block.isExam ? 'text-rose-200 font-bold' : 'text-slate-100'
            }`}
          >
            {block.title}
          </p>

          {(userState?.score || userState?.note) && (
            <div className="mt-2 rounded-lg border border-slate-800 bg-slate-950/70 px-2.5 py-1.5 text-xs text-slate-300">
              {userState.score && (
                <span className="mr-2 inline-block rounded bg-emerald-500/15 px-1.5 py-0.5 font-semibold text-emerald-300">
                  {userState.score}
                </span>
              )}
              {userState.note && <span>{userState.note}</span>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
