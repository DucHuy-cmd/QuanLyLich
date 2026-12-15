import { useRef, useState } from 'react';
import { Bell, CalendarPlus, Download, Upload, Volume2, X } from 'lucide-react';
import { ALL_BLOCKS, SUBJECT_META } from '../data/schedule';
import type { AppPersistedState, ReminderSettings, SubjectCode } from '../types';
import { downloadIcsFile } from '../utils/ics';
import { playChime, requestNotificationPermission, showBrowserNotification } from '../utils/notifications';
import { exportBackupJson } from '../utils/storage';

interface SettingsModalProps {
  open: boolean;
  state: AppPersistedState;
  onClose: () => void;
  onUpdateSettings: (next: ReminderSettings) => void;
  onImportState: (imported: AppPersistedState) => void;
}

const ALL_SUBJECTS: SubjectCode[] = ['TRR', 'OOP', 'TTHCM', 'WEB', 'KTMT', 'ENGLISH', 'LOVER', 'EXAM', 'ROUTINE'];

export function SettingsModal({ open, state, onClose, onUpdateSettings, onImportState }: SettingsModalProps) {
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const { settings } = state;
  const notifPerm = typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'unsupported';

  const handleEnableBrowserNotif = async () => {
    const res = await requestNotificationPermission();
    if (res === 'granted') {
      onUpdateSettings({ ...settings, browserNotifications: true });
      playChime(false);
      showBrowserNotification(
        'Đã bật nhắc nhở thành công!',
        'App sẽ thông báo khi sắp đến khung giờ ôn thi, học TA hoặc gọi NY.',
        'test-notif'
      );
      setStatusMsg('Đã bật thông báo trình duyệt & gửi thông báo thử.');
    } else if (res === 'denied') {
      setStatusMsg('Trình duyệt đang chặn thông báo. Hãy mở quyền Thông báo ở biểu tượng ổ khóa trên thanh địa chỉ.');
    } else {
      setStatusMsg('Trình duyệt này không hỗ trợ Notification API.');
    }
  };

  const handleExportIcs = () => {
    const count = downloadIcsFile(ALL_BLOCKS, settings.notifyCategories, settings.remindBeforeMinutes);
    setStatusMsg(`Đã tải file lich-on-thi-hk1-utc2.ics gồm ${count} sự kiện có chuông báo trước ${settings.remindBeforeMinutes} phút!`);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as AppPersistedState;
      if (!parsed || typeof parsed !== 'object' || !parsed.tasks) {
        setStatusMsg('File backup không hợp lệ.');
        return;
      }
      onImportState(parsed);
      setStatusMsg('Đã khôi phục dữ liệu tick & sổ tay lỗi sai thành công!');
    } catch {
      setStatusMsg('Không thể đọc file JSON backup.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Cài Đặt Nhắc Nhở & Đồng Bộ Lịch</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {statusMsg && (
          <div className="mt-4 rounded-xl border border-indigo-500/40 bg-indigo-950/40 px-3.5 py-2.5 text-xs text-indigo-200">
            {statusMsg}
          </div>
        )}

        {/* 1. Browser Notification & Sound */}
        <div className="mt-5 space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Bell className="h-4 w-4 text-indigo-400" />
              <div>
                <p className="text-sm font-semibold text-white">Thông báo trên trình duyệt / PC</p>
                <p className="text-xs text-slate-400">
                  Trạng thái quyền: <span className="font-semibold text-slate-200">{notifPerm}</span>
                </p>
              </div>
            </div>
            <button
              onClick={handleEnableBrowserNotif}
              className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              {notifPerm === 'granted' ? 'Test thông báo' : 'Bật thông báo'}
            </button>
          </div>

          <div className="flex items-center justify-between border-t border-slate-800/80 pt-3">
            <div className="flex items-center gap-2.5">
              <Volume2 className="h-4 w-4 text-emerald-400" />
              <span className="text-sm text-slate-200">Phát âm thanh chuông nhẹ khi chuyển ca</span>
            </div>
            <input
              type="checkbox"
              checked={settings.soundEnabled}
              onChange={(e) => {
                const enabled = e.target.checked;
                onUpdateSettings({ ...settings, soundEnabled: enabled });
                if (enabled) playChime(false);
              }}
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-indigo-600"
            />
          </div>

          <div className="flex items-center justify-between border-t border-slate-800/80 pt-3">
            <span className="text-sm text-slate-200">Nhắc trước khi bắt đầu block</span>
            <select
              value={settings.remindBeforeMinutes}
              onChange={(e) =>
                onUpdateSettings({ ...settings, remindBeforeMinutes: Number(e.target.value) })
              }
              className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-white"
            >
              <option value={0}>Đúng giờ (0 phút)</option>
              <option value={5}>Trước 5 phút</option>
              <option value={10}>Trước 10 phút</option>
              <option value={15}>Trước 15 phút</option>
            </select>
          </div>
        </div>

        {/* 2. Category selection */}
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <p className="text-sm font-semibold text-white">Nhóm việc muốn nhận nhắc nhở & xuất sang Google Calendar</p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {ALL_SUBJECTS.map((sub) => {
              const meta = SUBJECT_META[sub];
              return (
                <label
                  key={sub}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-2 text-xs text-slate-200"
                >
                  <input
                    type="checkbox"
                    checked={settings.notifyCategories[sub]}
                    onChange={(e) =>
                      onUpdateSettings({
                        ...settings,
                        notifyCategories: {
                          ...settings.notifyCategories,
                          [sub]: e.target.checked,
                        },
                      })
                    }
                    className="h-3.5 w-3.5 rounded border-slate-600 bg-slate-950 text-indigo-600"
                  />
                  <span className={`h-2 w-2 rounded-full ${meta.dotClass}`} />
                  <span className="truncate">{meta.label}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* 3. Export ICS to Google Calendar / Phone */}
        <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-950/15 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold text-emerald-300">
                <CalendarPlus className="h-4 w-4" />
                Xuất lịch sang Google Calendar / Điện thoại (.ics)
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Import 1 lần vào Google Calendar hoặc Apple Calendar để điện thoại rung chuông báo thức đúng giờ kể cả khi tắt laptop.
              </p>
            </div>
            <button
              onClick={handleExportIcs}
              className="shrink-0 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              Tải file .ics ngay
            </button>
          </div>
        </div>

        {/* 4. JSON Backup / Restore */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div>
            <p className="text-sm font-semibold text-white">Sao lưu & Chuyển thiết bị (JSON)</p>
            <p className="text-xs text-slate-400">Xuất toàn bộ trạng thái đã tick và Sổ tay lỗi sai</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => exportBackupJson(state)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700"
            >
              <Download className="h-3.5 w-3.5" />
              Xuất JSON
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700"
            >
              <Upload className="h-3.5 w-3.5" />
              Khôi phục
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
