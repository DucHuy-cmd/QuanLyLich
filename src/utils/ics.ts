import { SUBJECT_META } from '../data/schedule';
import type { SubjectCode, TaskBlock } from '../types';

function toIcsUtc(date: string, time: string): string {
  const dt = new Date(`${date}T${time}:00+07:00`);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  const hh = String(dt.getUTCHours()).padStart(2, '0');
  const mm = String(dt.getUTCMinutes()).padStart(2, '0');
  const ss = String(dt.getUTCSeconds()).padStart(2, '0');
  return `${y}${m}${d}T${hh}${mm}${ss}Z`;
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

export function generateIcsContent(
  blocks: TaskBlock[],
  includeCategories: Record<SubjectCode, boolean>,
  remindBeforeMinutes: number
): string {
  const nowStamp = toIcsUtc(
    new Date().toISOString().slice(0, 10),
    new Date().toISOString().slice(11, 16)
  );

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//UTC2//LichOnThiHK1//VI',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Lịch Ôn Thi HK1 - UTC2',
    'X-WR-TIMEZONE:Asia/Ho_Chi_Minh',
  ];

  const alarmMinutes = Math.max(1, remindBeforeMinutes || 5);

  for (const b of blocks) {
    if (!includeCategories[b.subject]) continue;
    const label = SUBJECT_META[b.subject].label;
    const summary = b.isExam ? `🚨 ${b.title}` : `[${label}] ${b.title}`;
    const desc = `Chặng ${b.phaseId} | Nhóm: ${label}${b.isMockTest ? ' | Giải đề bấm giờ' : ''}`;

    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${b.id}@quanlylich.utc2`);
    lines.push(`DTSTAMP:${nowStamp}`);
    lines.push(`DTSTART:${toIcsUtc(b.date, b.startTime)}`);
    lines.push(`DTEND:${toIcsUtc(b.date, b.endTime)}`);
    lines.push(`SUMMARY:${escapeIcsText(summary)}`);
    lines.push(`DESCRIPTION:${escapeIcsText(desc)}`);
    lines.push('BEGIN:VALARM');
    lines.push(`TRIGGER:-PT${b.isExam ? 30 : alarmMinutes}M`);
    lines.push('ACTION:DISPLAY');
    lines.push(`DESCRIPTION:${escapeIcsText(`Sắp đến giờ: ${summary}`)}`);
    lines.push('END:VALARM');
    lines.push('END:VEVENT');
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function downloadIcsFile(
  blocks: TaskBlock[],
  includeCategories: Record<SubjectCode, boolean>,
  remindBeforeMinutes: number
): number {
  const filtered = blocks.filter((b) => includeCategories[b.subject]);
  const content = generateIcsContent(blocks, includeCategories, remindBeforeMinutes);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'lich-on-thi-hk1-utc2.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  return filtered.length;
}
