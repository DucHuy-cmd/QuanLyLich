import { useEffect, useState } from 'react';
import { BookMarked, CheckCircle2, X } from 'lucide-react';
import { SUBJECT_META } from '../data/schedule';
import type { TaskBlock, TaskUserState } from '../types';

interface TickNoteModalProps {
  block: TaskBlock | null;
  existingState?: TaskUserState;
  onClose: () => void;
  onSave: (
    block: TaskBlock,
    payload: { markDone: boolean; score: string; note: string; addToMistakeVault: boolean }
  ) => void;
}

export function TickNoteModal({ block, existingState, onClose, onSave }: TickNoteModalProps) {
  const [score, setScore] = useState('');
  const [note, setNote] = useState('');
  const [addToVault, setAddToVault] = useState(true);

  useEffect(() => {
    if (!block) return;
    setScore(existingState?.score ?? '');
    setNote(existingState?.note ?? '');
    setAddToVault(
      Boolean(block.isMockTest || block.isMistakeReview || block.relatedExam || block.subject === 'ENGLISH')
    );
  }, [block, existingState]);

  if (!block) return null;

  const canSaveToVault = Boolean(block.relatedExam || block.subject === 'ENGLISH');
  const meta = SUBJECT_META[block.subject];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(block, {
      markDone: true,
      score: score.trim(),
      note: note.trim(),
      addToMistakeVault: canSaveToVault && addToVault && Boolean(note.trim() || score.trim()),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${meta.badgeClass}`}>
              {meta.label}
            </span>
            <h3 className="mt-2 text-base font-semibold text-white">{block.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {(block.isMockTest || block.isMistakeReview || block.relatedExam) && (
          <div className="mt-4">
            <label className="block text-xs font-medium text-slate-300">
              Điểm số / Kết quả (tuỳ chọn)
            </label>
            <input
              type="text"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              placeholder="Ví dụ: 8.5/10 hoặc Đúng 18/20 câu"
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        )}

        <div className="mt-4">
          <label className="block text-xs font-medium text-slate-300">
            Lỗi sai hay gặp / Công thức cần nhớ / Ghi chú nhanh
          </label>
          <textarea
            rows={4}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ví dụ: Quên điều kiện liên thông Euler; Sai dấu bù 2 IEEE 754; Nhớ giải phóng con trỏ trong Destructor..."
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        {canSaveToVault && (
          <label className="mt-3 flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-2.5 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={addToVault}
              onChange={(e) => setAddToVault(e.target.checked)}
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
            />
            <BookMarked className="h-4 w-4 text-amber-400" />
            <span>Lưu ghi chú này vào tab <strong>Sổ tay lỗi sai</strong> để rà soát trước ngày thi</span>
          </label>
        )}

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-slate-800"
          >
            Hủy
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
          >
            <CheckCircle2 className="h-4 w-4" />
            Lưu & Đánh dấu xong
          </button>
        </div>
      </form>
    </div>
  );
}
