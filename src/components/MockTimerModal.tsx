import { useEffect, useState } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw, Timer, X } from 'lucide-react';
import type { TaskBlock } from '../types';
import { formatTimerSeconds, getDefaultMockMinutes } from '../utils/time';
import { playChime } from '../utils/notifications';

interface MockTimerModalProps {
  block: TaskBlock | null;
  onClose: () => void;
  onCompleteTask: (block: TaskBlock) => void;
}

export function MockTimerModal({ block, onClose, onCompleteTask }: MockTimerModalProps) {
  const defaultMinutes = block ? getDefaultMockMinutes(block) : 90;
  const [durationMinutes, setDurationMinutes] = useState(defaultMinutes);
  const [secondsLeft, setSecondsLeft] = useState(defaultMinutes * 60);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!block) return;
    const mins = getDefaultMockMinutes(block);
    setDurationMinutes(mins);
    setSecondsLeft(mins * 60);
    setRunning(false);
    setFinished(false);
  }, [block]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setFinished(true);
          playChime(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  if (!block) return null;

  const totalSec = durationMinutes * 60;
  const progress = totalSec > 0 ? ((totalSec - secondsLeft) / totalSec) * 100 : 0;

  const selectPreset = (mins: number) => {
    setRunning(false);
    setFinished(false);
    setDurationMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 text-indigo-400">
            <Timer className="h-5 w-5" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              {block.isMockTest ? 'Bấm Giờ Giải Đề Thi Thử' : 'Đồng Hồ Tập Trung'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            aria-label="Đóng"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <h3 className="mt-2 text-base font-semibold text-white">{block.title}</h3>
        <p className="mt-1 text-xs text-slate-400">
          Khung giờ gốc: {block.startTime} – {block.endTime}
        </p>

        <div className="mt-6 flex flex-col items-center rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
          <div
            className={`font-mono text-5xl font-bold tracking-tight ${
              finished ? 'text-rose-400 animate-pulse' : running ? 'text-emerald-400' : 'text-white'
            }`}
          >
            {formatTimerSeconds(secondsLeft)}
          </div>
          {finished && (
            <p className="mt-2 text-xs font-medium text-rose-400">
              Hết giờ làm bài! Hãy chấm điểm và ghi lỗi sai ngay.
            </p>
          )}
          <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-500"
              style={{ width: `${Math.min(100, progress)}%` }}
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {[30, 45, 60, 90, 120, 180].map((m) => (
            <button
              key={m}
              onClick={() => selectPreset(m)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                durationMinutes === m
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {m}p
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={() => setRunning((r) => !r)}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
              running
                ? 'bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/30'
                : 'bg-indigo-600 text-white hover:bg-indigo-500'
            }`}
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? 'Tạm dừng' : 'Bắt đầu'}
          </button>

          <button
            onClick={() => {
              setRunning(false);
              setFinished(false);
              setSecondsLeft(durationMinutes * 60);
            }}
            className="rounded-xl border border-slate-700 bg-slate-800 p-3 text-slate-300 hover:bg-slate-700"
            title="Đặt lại"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            onClick={() => {
              onCompleteTask(block);
              onClose();
            }}
            className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
          >
            <CheckCircle2 className="h-4 w-4" />
            Xong & Tick
          </button>
        </div>
      </div>
    </div>
  );
}
