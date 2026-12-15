import type { TaskBlock, TaskUserState } from '../types';

export function toLocalDateStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function blockStartMs(block: TaskBlock): number {
  return new Date(`${block.date}T${block.startTime}:00+07:00`).getTime();
}

export function blockEndMs(block: TaskBlock): number {
  return new Date(`${block.date}T${block.endTime}:00+07:00`).getTime();
}

export function formatDuration(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (days > 0) return `${days} ngày ${hours}g`;
  if (hours > 0) return `${hours}g ${String(mins).padStart(2, '0')}p`;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatTimerSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function getLiveStateForToday(
  blocks: TaskBlock[],
  nowMs: number,
  taskStates: Record<string, TaskUserState>
): {
  currentBlock: TaskBlock | null;
  nextBlock: TaskBlock | null;
} {
  let currentBlock: TaskBlock | null = null;
  let nextBlock: TaskBlock | null = null;

  for (const b of blocks) {
    const start = blockStartMs(b);
    const end = blockEndMs(b);
    if (nowMs >= start && nowMs < end) {
      currentBlock = b;
    } else if (nowMs < start && !nextBlock) {
      const status = taskStates[b.id]?.status ?? 'pending';
      if (status !== 'skipped') {
        nextBlock = b;
      }
    }
  }

  return { currentBlock, nextBlock };
}

export function getDefaultMockMinutes(block: TaskBlock): number {
  const diffMin = Math.max(30, toMinutes(block.endTime) - toMinutes(block.startTime));
  // Usually exam papers are 90 or 120 mins, or full block duration if shorter
  if (block.title.includes('số 2 & số 3')) return 180;
  if (diffMin >= 150) return 90;
  return diffMin;
}
