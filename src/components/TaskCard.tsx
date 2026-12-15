import { BookOpen, Check, Clock, History, RotateCcw, StickyNote, Timer } from 'lucide-react';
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
  isUpcoming,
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
      className={`group relative rounded-2xl border border-l-4 p-4 transition-all ${meta.borderClass} ${
        isLive
          ? 'border-indigo-500/60 bg-indigo-950/30 shadow-lg shadow-indigo-950/30'
          : isDone
            ? 'border-slate-800/70 bg-slate-900/40 opacity-75'
            : isPostponed
              ? 'border-amber-500/30 bg-amber-950/15'
              : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
      }`}
    >
      <div className="flex items-start gap-3.5">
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
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-800/90 px-2 py-0.5 font-mono text-xs font-semibold text-slate-200">
              <Clock className="h-3 w-3 text-slate-400" />
              {block.startTime} – {block.endTime}
            </span>

            <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}>
              {meta.label}
            </span>

            {isLive && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                Đang diễn ra
              </span>
            )}

            {isUpcoming && !isLive && (
              <span className="inline-flex items-center rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
                Sắp tới
              </span>
            )}

            {block.isMockTest && (
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-300">
                <Timer className="h-3 w-3" />
                Bấm giờ
              </span>
            )}

            {block.isMistakeReview && (
              <span className="inline-flex items-center gap-1 rounded-md bg-purple-500/15 px-2 py-0.5 text-[11px] font-medium text-purple-300">
                <BookOpen className="h-3 w-3" />
                Sổ tay
              </span>
            )}

            {isPostponed && (
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/20 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                <History className="h-3 w-3" />
                Đã đưa vào Cần bù
              </span>
            )}
          </div>

          <p
            className={`mt-2 text-sm font-medium leading-relaxed ${
              isDone ? 'text-slate-400 line-through' : block.isExam ? 'text-rose-200 font-bold' : 'text-slate-100'
            }`}
          >
            {block.title}
          </p>

          {(userState?.score || userState?.note) && (
            <div className="mt-2.5 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs text-slate-300">
              {userState.score && (
                <span className="mr-2 inline-block rounded bg-emerald-500/15 px-1.5 py-0.5 font-semibold text-emerald-300">
                  Kết quả: {userState.score}
                </span>
              )}
              {userState.note && <span className="text-slate-300">{userState.note}</span>}
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {(block.subject !== 'ROUTINE' || block.isMockTest) && (
              <button
                onClick={() => onOpenTimer(block)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:border-indigo-500/50 hover:bg-indigo-500/15 hover:text-indigo-200"
              >
                <Timer className="h-3.5 w-3.5" />
                Bấm giờ
              </button>
            )}

            <button
              onClick={() => onOpenNote(block)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:border-amber-500/50 hover:bg-amber-500/15 hover:text-amber-200"
            >
              <StickyNote className="h-3.5 w-3.5" />
              {userState?.note || userState?.score ? 'Sửa ghi chú' : 'Ghi chú / Lỗi sai'}
            </button>

            {!block.isExam && (
              <button
                onClick={() => onPostpone(block)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                  isPostponed
                    ? 'border-amber-500/40 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25'
                    : 'border-slate-700/80 bg-slate-800/70 text-slate-400 hover:border-amber-500/40 hover:text-amber-200'
                }`}
                title={isPostponed ? 'Khôi phục về trạng thái chờ' : 'Chưa làm kịp? Đưa vào hàng chờ Cần bù'}
              >
                {isPostponed ? <RotateCcw className="h-3.5 w-3.5" /> : <History className="h-3.5 w-3.5" />}
                {isPostponed ? 'Khôi phục' : 'Dời / Bù'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
