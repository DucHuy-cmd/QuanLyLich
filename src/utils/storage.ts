import type { AppPersistedState, ReminderSettings } from '../types';

const STORAGE_KEY = 'quanlylich_hk1_utc2_v1';

export const DEFAULT_SETTINGS: ReminderSettings = {
  browserNotifications: true,
  soundEnabled: true,
  remindBeforeMinutes: 5,
  hideRoutine: false,
  notifyCategories: {
    TRR: true,
    OOP: true,
    TTHCM: true,
    WEB: true,
    KTMT: true,
    ENGLISH: true,
    LOVER: true,
    ROUTINE: false,
    EXAM: true,
  },
};

export const DEFAULT_STATE: AppPersistedState = {
  tasks: {},
  mistakes: [],
  settings: DEFAULT_SETTINGS,
  notifiedKeys: [],
};

export function loadPersistedState(): AppPersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AppPersistedState>;
    return {
      tasks: parsed.tasks ?? {},
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      settings: {
        ...DEFAULT_SETTINGS,
        ...(parsed.settings ?? {}),
        notifyCategories: {
          ...DEFAULT_SETTINGS.notifyCategories,
          ...(parsed.settings?.notifyCategories ?? {}),
        },
      },
      notifiedKeys: Array.isArray(parsed.notifiedKeys) ? parsed.notifiedKeys.slice(-500) : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function savePersistedState(state: AppPersistedState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function exportBackupJson(state: AppPersistedState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `on-thi-hk1-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
