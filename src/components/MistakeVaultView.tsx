import { useState } from 'react';
import { BookMarked, CheckCircle2, History, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { ALL_BLOCKS, EXAMS, SCHEDULE_DAYS, SUBJECT_META } from '../data/schedule';
import type { ExamInfo, MistakeEntry, TaskBlock, TaskUserState } from '../types';

interface MistakeVaultViewProps {
  taskStates: Record<string, TaskUserState>;
  mistakes: MistakeEntry[];
  onAddMistake: (entry: Omit<MistakeEntry, 'id' | 'createdAt' | 'resolved'>) => void;
  onToggleMistakeResolved: (id: string) => void;
  onDeleteMistake: (id: string) => void;
  onCompletePostponed: (block: TaskBlock) => void;
  onRestorePostponed: (block: TaskBlock) => void;
  onJumpToDay: (date: string) => void;
}

export function MistakeVaultView({
  taskStates,
  mistakes,
  onAddMistake,
  onToggleMistakeResolved,
  onDeleteMistake,
  onCompletePostponed,
  onRestorePostponed,
  onJumpToDay,
}: MistakeVaultViewProps) {
  const [filterSubject, setFilterSubject] = useState<'ALL' | ExamInfo['id'] | 'ENGLISH'>('ALL');
  const [newSubject, setNewSubject] = useState<ExamInfo['id'] | 'ENGLISH'>('TRR');
  const [newTitle, setNewTitle] = useState('');
  const [newScore, setNewScore] = useState('');
  const [newContent, setNewContent] = useState('');

  const postponedBlocks = ALL_BLOCKS.filter((b) => taskStates[b.id]?.status === 'postponed');

  const filteredMistakes = mistakes.filter((m) =>
    filterSubject === 'ALL' ? true : m.subject === filterSubject
  );

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;
    onAddMistake({
      subject: newSubject,
      date: new Date().toISOString().slice(0, 10),
      title: newTitle.trim() || `Ghi chú ${SUBJECT_META[newSubject].label}`,
      score: newScore.trim() || undefined,
      content: newContent.trim(),
    });
    setNewTitle('');
    setNewScore('');
    setNewContent('');
  };

  return (
    <div className="space-y-6">
      {/* Tiến độ 5 học phần + Tiếng Anh + Gọi NY */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
        <h2 className="text-base font-bold text-white">Tiến Độ 5 Học Phần & Lịch Song Song</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EXAMS.map((exam) => {
            const blocks = ALL_BLOCKS.filter((b) => b.subject === exam.id);
            const done = blocks.filter((b) => taskStates[b.id]?.status === 'done').length;
            const pct = blocks.length > 0 ? Math.round((done / blocks.length) * 100) : 0;
            const examDone = ALL_BLOCKS.some(
              (b) => b.isExam && b.relatedExam === exam.id && taskStates[b.id]?.status === 'done'
            );

            return (
              <div key={exam.id} className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] text-slate-400">
                      {exam.code} • Phòng {exam.room}
                    </span>
                    <h3 className="mt-0.5 text-sm font-bold text-white">{exam.name}</h3>
                  </div>
                  {exam.isWeakSubject && (
                    <span className="shrink-0 rounded bg-orange-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-orange-300">
                      Môn yếu
                    </span>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                  <span>
                    Thi: <strong className="text-slate-200">{exam.date.split('-').reverse().join('/')}</strong> ({exam.startTime})
                  </span>
                  <span className="font-semibold text-indigo-300">
                    {done}/{blocks.length} ca ({pct}%)
                  </span>
                </div>

                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, backgroundColor: exam.color }}
                  />
                </div>

                {examDone && (
                  <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Đã hoàn thành kỳ thi!
                  </p>
                )}
              </div>
            );
          })}

          {/* English + Lover */}
          {(['ENGLISH', 'LOVER'] as const).map((cat) => {
            const blocks = ALL_BLOCKS.filter((b) => b.subject === cat);
            const done = blocks.filter((b) => taskStates[b.id]?.status === 'done').length;
            const pct = blocks.length > 0 ? Math.round((done / blocks.length) * 100) : 0;
            const meta = SUBJECT_META[cat];
            return (
              <div key={cat} className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <span className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-semibold ${meta.badgeClass}`}>
                  {meta.label}
                </span>
                <p className="mt-2 text-xs text-slate-400">
                  {cat === 'ENGLISH'
                    ? 'Tối T3–T5–T7 (nghỉ 31/12 & 02/01) + 60p/ngày + Full Test 450 (14/01)'
                    : '2 tiếng/ngày luân phiên tuần sáng/tối & bù tối ngày thi 07h00'}
                </p>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-300">
                  <span>Đã tick</span>
                  <span className="font-semibold">
                    {done}/{blocks.length} buổi ({pct}%)
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full ${cat === 'ENGLISH' ? 'bg-emerald-500' : 'bg-pink-500'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Hàng chờ Cần Bù (Rollover) */}
      <section className="rounded-2xl border border-amber-500/30 bg-amber-950/10 p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-amber-400" />
            <h2 className="text-base font-bold text-white">
              Hàng Chờ Cần Bù ({postponedBlocks.length})
            </h2>
          </div>
          <span className="text-xs text-amber-300/80">
            Các block bạn bấm "Dời / Bù" sẽ nằm gọn ở đây để không quên
          </span>
        </div>

        {postponedBlocks.length === 0 ? (
          <p className="mt-3 text-sm text-slate-400">
            Tuyệt vời! Bạn chưa bị tồn đọng việc nào cần bù.
          </p>
        ) : (
          <div className="mt-4 space-y-2.5">
            {postponedBlocks.map((b) => {
              const dayInfo = SCHEDULE_DAYS.find((d) => d.date === b.date);
              const meta = SUBJECT_META[b.subject];
              return (
                <div
                  key={b.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/90 p-3.5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-amber-300">{dayInfo?.dayLabel ?? b.date}</span>
                      <span className="font-mono text-slate-400">
                        {b.startTime}–{b.endTime}
                      </span>
                      <span className={`rounded border px-1.5 py-0.5 text-[11px] font-medium ${meta.badgeClass}`}>
                        {meta.label}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-white">{b.title}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      onClick={() => onJumpToDay(b.date)}
                      className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-800"
                    >
                      Xem ngày
                    </button>
                    <button
                      onClick={() => onRestorePostponed(b)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-800"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Khôi phục
                    </button>
                    <button
                      onClick={() => onCompletePostponed(b)}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Đã bù xong
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Sổ tay lỗi sai & Công thức */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <BookMarked className="h-5 w-5 text-purple-400" />
            <h2 className="text-base font-bold text-white">Sổ Tay Lỗi Sai & Điểm Số</h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['ALL', 'TRR', 'OOP', 'TTHCM', 'WEB', 'KTMT', 'ENGLISH'] as const).map((sub) => (
              <button
                key={sub}
                onClick={() => setFilterSubject(sub)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  filterSubject === sub
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {sub === 'ALL' ? 'Tất cả' : SUBJECT_META[sub].label}
              </button>
            ))}
          </div>
        </div>

        {/* Form thêm nhanh lỗi sai */}
        <form onSubmit={handleAddSubmit} className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <select
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value as ExamInfo['id'] | 'ENGLISH')}
              className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-white focus:border-indigo-500 focus:outline-none"
            >
              {EXAMS.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.shortName}
                </option>
              ))}
              <option value="ENGLISH">Tiếng Anh</option>
            </select>

            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Tên đề / Chương (vd: Đề thử số 1)"
              className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />

            <input
              type="text"
              value={newScore}
              onChange={(e) => setNewScore(e.target.value)}
              placeholder="Điểm (tuỳ chọn, vd: 8.0/10)"
              className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Nhập lỗi sai cần tránh hoặc công thức hay quên..."
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              <Plus className="h-4 w-4" />
              Thêm ghi chú
            </button>
          </div>
        </form>

        <div className="mt-4 space-y-2.5">
          {filteredMistakes.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-400">
              Chưa có ghi chú lỗi sai nào trong mục này. Khi bấm tick hoàn thành hoặc "Ghi chú / Lỗi sai" trên từng ca học, ghi chú sẽ tự động tập hợp về đây.
            </p>
          ) : (
            filteredMistakes.map((m) => {
              const meta = SUBJECT_META[m.subject];
              return (
                <div
                  key={m.id}
                  className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 transition ${
                    m.resolved
                      ? 'border-slate-800/60 bg-slate-950/30 opacity-65'
                      : 'border-slate-800 bg-slate-950/70'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded border px-1.5 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}>
                        {meta.label}
                      </span>
                      <span className="text-xs font-semibold text-slate-200">{m.title}</span>
                      {m.score && (
                        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                          {m.score}
                        </span>
                      )}
                      <span className="text-[11px] text-slate-500">{m.date}</span>
                    </div>
                    <p className={`mt-1.5 text-sm leading-relaxed ${m.resolved ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                      {m.content}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      onClick={() => onToggleMistakeResolved(m.id)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                        m.resolved
                          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                          : 'border-slate-700 text-slate-300 hover:border-emerald-500/40 hover:text-emerald-300'
                      }`}
                    >
                      {m.resolved ? 'Đã khắc phục' : 'Xong lỗi này'}
                    </button>
                    <button
                      onClick={() => onDeleteMistake(m.id)}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-800 hover:text-rose-400"
                      title="Xóa ghi chú"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
