import { Calendar, CheckCircle2, Flag } from 'lucide-react';
import { PHASES, SCHEDULE_DAYS } from '../data/schedule';
import type { TaskUserState } from '../types';

interface RoadmapViewProps {
  selectedDate: string;
  todayStr: string;
  taskStates: Record<string, TaskUserState>;
  onSelectDate: (date: string) => void;
}

export function RoadmapView({ selectedDate, todayStr, taskStates, onSelectDate }: RoadmapViewProps) {
  return (
    <div className="space-y-6">
      {PHASES.map((phase) => {
        const days = SCHEDULE_DAYS.filter((d) => d.phaseId === phase.id);
        const totalBlocks = days.reduce((acc, d) => acc + d.blocks.filter((b) => b.subject !== 'ROUTINE').length, 0);
        const doneBlocks = days.reduce(
          (acc, d) =>
            acc +
            d.blocks.filter((b) => b.subject !== 'ROUTINE' && taskStates[b.id]?.status === 'done').length,
          0
        );
        const phasePct = totalBlocks > 0 ? Math.round((doneBlocks / totalBlocks) * 100) : 0;

        return (
          <section key={phase.id} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-base font-bold text-white">{phase.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{phase.note}</p>
              </div>
              <div className="shrink-0 text-right">
                <span className="text-xs font-semibold text-indigo-300">
                  {doneBlocks}/{totalBlocks} việc chính ({phasePct}%)
                </span>
                <div className="mt-1.5 h-1.5 w-36 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all"
                    style={{ width: `${phasePct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {days.map((day) => {
                const studyBlocks = day.blocks.filter((b) => b.subject !== 'ROUTINE');
                const doneCount = studyBlocks.filter((b) => taskStates[b.id]?.status === 'done').length;
                const hasExam = day.blocks.some((b) => b.isExam);
                const isToday = day.date === todayStr;
                const isSelected = day.date === selectedDate;
                const allDone = studyBlocks.length > 0 && doneCount === studyBlocks.length;

                return (
                  <button
                    key={day.date}
                    onClick={() => onSelectDate(day.date)}
                    className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-950/40 ring-1 ring-indigo-500/40'
                        : hasExam
                          ? 'border-rose-500/40 bg-rose-950/20 hover:border-rose-400'
                          : allDone
                            ? 'border-emerald-500/30 bg-emerald-950/15 hover:border-emerald-400/60'
                            : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          {day.dayLabel}
                        </span>
                        <div className="flex items-center gap-1">
                          {isToday && (
                            <span className="rounded bg-indigo-500/25 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-300">
                              Hôm nay
                            </span>
                          )}
                          {hasExam && (
                            <span className="inline-flex items-center gap-0.5 rounded bg-rose-500/25 px-1.5 py-0.5 text-[10px] font-bold text-rose-300">
                              <Flag className="h-2.5 w-2.5" />
                              THI
                            </span>
                          )}
                          {allDone && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                        </div>
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-slate-300 line-clamp-1">{day.focusLabel}</p>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                      <span>
                        {doneCount}/{studyBlocks.length} hoàn thành
                      </span>
                      <span className="text-indigo-400">Mở ngày →</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
