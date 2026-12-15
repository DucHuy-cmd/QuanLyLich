export type SubjectCode =
  | 'TRR'
  | 'OOP'
  | 'TTHCM'
  | 'WEB'
  | 'KTMT'
  | 'ENGLISH'
  | 'LOVER'
  | 'ROUTINE'
  | 'EXAM';

export type SessionPeriod = 'morning' | 'afternoon' | 'evening';

export type TaskStatus = 'pending' | 'done' | 'postponed' | 'skipped';

export interface ExamInfo {
  id: Exclude<SubjectCode, 'ENGLISH' | 'LOVER' | 'ROUTINE' | 'EXAM'>;
  code: string;
  name: string;
  shortName: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  room: string;
  prepDays: number;
  isWeakSubject?: boolean;
  color: string;
}

export interface PhaseInfo {
  id: number;
  title: string;
  startDate: string;
  endDate: string;
  note: string;
}

export interface TaskBlock {
  id: string;
  date: string; // YYYY-MM-DD
  phaseId: number;
  session: SessionPeriod;
  startTime: string; // HH:mm
  endTime: string; // HH:mm (for single-point tasks like 21h30 Ngủ sớm, endTime = 22:00)
  title: string;
  subject: SubjectCode;
  relatedExam?: ExamInfo['id'];
  isExam?: boolean;
  isMockTest?: boolean;
  isMistakeReview?: boolean;
  isClass?: boolean;
}

export interface DaySchedule {
  date: string; // YYYY-MM-DD
  dayLabel: string; // e.g. "T4, 16/12"
  phaseId: number;
  focusLabel: string;
  blocks: TaskBlock[];
}

export interface TaskUserState {
  status: TaskStatus;
  completedAt?: string;
  postponedTo?: string; // YYYY-MM-DD
  score?: string;
  note?: string;
}

export interface MistakeEntry {
  id: string;
  subject: ExamInfo['id'] | 'ENGLISH';
  taskId?: string;
  date: string;
  title: string;
  score?: string;
  content: string;
  createdAt: string;
  resolved: boolean;
}

export interface ReminderSettings {
  browserNotifications: boolean;
  soundEnabled: boolean;
  remindBeforeMinutes: number; // 0, 5, 10, 15
  hideRoutine: boolean;
  notifyCategories: Record<SubjectCode, boolean>;
}

export interface AppPersistedState {
  tasks: Record<string, TaskUserState>;
  mistakes: MistakeEntry[];
  settings: ReminderSettings;
  notifiedKeys: string[]; // track already fired reminders in localStorage
}
