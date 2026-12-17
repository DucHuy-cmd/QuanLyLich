import type { DaySchedule, ExamInfo, PhaseInfo, SessionPeriod, SubjectCode, TaskBlock } from '../types';

export const STUDENT_INFO = {
  name: 'Lê Võ Đức Huy',
  mssv: '6651071098',
  className: 'CNTT K66 – UTC2',
  strategy: 'Tập trung ban ngày – Đóng sách 20h30 – Săn học bổng',
  period: '17/12/2026 – 19/01/2027',
};

export const EXAMS: ExamInfo[] = [
  {
    id: 'TRR',
    code: 'IT1.105.3',
    name: 'Toán rời rạc',
    shortName: 'Toán rời rạc',
    date: '2026-12-29',
    startTime: '08:30',
    endTime: '10:30',
    room: '204DN',
    prepDays: 7.5,
    color: '#3b82f6',
  },
  {
    id: 'OOP',
    code: 'IT1.108.3',
    name: 'Lập trình hướng đối tượng (OOP)',
    shortName: 'OOP',
    date: '2027-01-05',
    startTime: '07:00',
    endTime: '09:00',
    room: 'P203E7',
    prepDays: 5.5,
    color: '#8b5cf6',
  },
  {
    id: 'TTHCM',
    code: 'PS0.005.2',
    name: 'Tư tưởng Hồ Chí Minh',
    shortName: 'Tư tưởng HCM',
    date: '2027-01-08',
    startTime: '07:00',
    endTime: '08:30',
    room: '201DN',
    prepDays: 3.5,
    color: '#f59e0b',
  },
  {
    id: 'WEB',
    code: 'IT1.106.3',
    name: 'Thiết kế Web',
    shortName: 'Thiết kế Web',
    date: '2027-01-16',
    startTime: '08:30',
    endTime: '10:30',
    room: 'P206E7',
    prepDays: 6.5,
    isWeakSubject: true,
    color: '#06b6d4',
  },
  {
    id: 'KTMT',
    code: 'IT1.107.3',
    name: 'Kiến trúc & tổ chức máy tính',
    shortName: 'KTMT',
    date: '2027-01-19',
    startTime: '13:00',
    endTime: '15:00',
    room: '402DN',
    prepDays: 7.0,
    isWeakSubject: true,
    color: '#f97316',
  },
];

export const PHASES: PhaseInfo[] = [
  {
    id: 1,
    title: 'Chặng 1: Toán Rời Rạc & Xây Móng Sớm KTMT, Thiết Kế Web',
    startDate: '2026-12-17',
    endDate: '2026-12-28',
    note: 'Chiều Thứ Năm 17/12 nghỉ việc cá nhân. Tuần 17–20/12 gọi NY buổi tối và còn 1 buổi lên trường sáng T7 19/12 (chiều T6 18/12 học ở nhà). Từ T2 21/12 chuyển sang gọi NY buổi sáng (07h00–08h30).',
  },
  {
    id: 2,
    title: 'Chặng 2: Dứt Điểm OOP & Gạch Khung Tư Tưởng HCM',
    startDate: '2026-12-29',
    endDate: '2027-01-04',
    note: 'Tối T3 29/12 vẫn đi học Buổi 24; trung tâm nghỉ 2 buổi 31/12 & 02/01. Tuần này gọi NY buổi tối (18h30–20h30), sau 20h30 đóng sách nghỉ ngơi hoàn toàn.',
  },
  {
    id: 3,
    title: 'Chặng 3: Dứt Điểm Tư Tưởng Hồ Chí Minh',
    startDate: '2027-01-05',
    endDate: '2027-01-07',
    note: 'Trung tâm tiếng Anh học lại từ tối T3 (05/01). Sáng 05/01 thi OOP lúc 07h00 nên dậy 05h30 ăn sáng nhẹ và dời cuộc gọi NY sang tối.',
  },
  {
    id: 4,
    title: 'Chặng 4: Tách Ngày Thiết Kế Web & KTMT + Chạy Đà Test 450',
    startDate: '2027-01-08',
    endDate: '2027-01-15',
    note: 'Từ 09/01–14/01 các khung tiếng Anh chuyển sang tổng ôn thi thử cho bài Full Test 450 tối 14/01. Tuần 11–17/01 gọi NY buổi tối (18h30–20h30), sau 20h30 nghỉ hoàn toàn.',
  },
  {
    id: 5,
    title: 'Chặng 5: All-In Kiến Trúc & Tổ Chức Máy Tính',
    startDate: '2027-01-16',
    endDate: '2027-01-19',
    note: 'Thi xong Thiết kế Web sáng 16/01, bỏ qua buổi bổ trợ online chiều 16/01 để ngủ bù và dồn 100% lực cho KTMT (thi 13h00 chiều 19/01).',
  },
];

export const SUBJECT_META: Record<
  SubjectCode,
  { label: string; badgeClass: string; borderClass: string; dotClass: string }
> = {
  TRR: {
    label: 'Toán rời rạc',
    badgeClass: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    borderClass: 'border-l-blue-500',
    dotClass: 'bg-blue-500',
  },
  OOP: {
    label: 'OOP',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    borderClass: 'border-l-violet-500',
    dotClass: 'bg-violet-500',
  },
  TTHCM: {
    label: 'Tư tưởng HCM',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    borderClass: 'border-l-amber-500',
    dotClass: 'bg-amber-500',
  },
  WEB: {
    label: 'Thiết kế Web',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    borderClass: 'border-l-cyan-500',
    dotClass: 'bg-cyan-500',
  },
  KTMT: {
    label: 'KTMT',
    badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    borderClass: 'border-l-orange-500',
    dotClass: 'bg-orange-500',
  },
  ENGLISH: {
    label: 'Tiếng Anh',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    borderClass: 'border-l-emerald-500',
    dotClass: 'bg-emerald-500',
  },
  LOVER: {
    label: 'Gọi NY',
    badgeClass: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
    borderClass: 'border-l-pink-500',
    dotClass: 'bg-pink-500',
  },
  ROUTINE: {
    label: 'Sinh hoạt',
    badgeClass: 'bg-slate-700/40 text-slate-300 border-slate-600/40',
    borderClass: 'border-l-slate-600',
    dotClass: 'bg-slate-500',
  },
  EXAM: {
    label: 'THI CHÍNH THỨC',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    borderClass: 'border-l-rose-500',
    dotClass: 'bg-rose-500',
  },
};

type RawBlock = [
  session: SessionPeriod,
  startTime: string,
  endTime: string,
  title: string,
  subject: SubjectCode,
  flags?: {
    relatedExam?: ExamInfo['id'];
    isExam?: boolean;
    isMockTest?: boolean;
    isMistakeReview?: boolean;
    isClass?: boolean;
  }
];

function buildDay(
  date: string,
  dayLabel: string,
  phaseId: number,
  focusLabel: string,
  rawBlocks: RawBlock[]
): DaySchedule {
  const blocks: TaskBlock[] = rawBlocks.map(([session, startTime, endTime, title, subject, flags], index) => {
    const relatedExam =
      flags?.relatedExam ??
      (subject === 'TRR' || subject === 'OOP' || subject === 'TTHCM' || subject === 'WEB' || subject === 'KTMT'
        ? subject
        : undefined);
    return {
      id: `${date}_${String(index + 1).padStart(2, '0')}`,
      date,
      phaseId,
      session,
      startTime,
      endTime,
      title,
      subject,
      relatedExam,
      isExam: flags?.isExam,
      isMockTest: flags?.isMockTest,
      isMistakeReview: flags?.isMistakeReview,
      isClass: flags?.isClass,
    };
  });

  return { date, dayLabel, phaseId, focusLabel, blocks };
}

export const SCHEDULE_DAYS: DaySchedule[] = [
  // ==================== CHẶNG 1 (17/12 – 28/12/2026) ====================
  buildDay('2026-12-17', 'T5, 17/12', 1, 'KTMT (Móng 1)', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '10:30', 'Hệ đếm, số bù 2 & dấu phẩy động IEEE 754', 'KTMT'],
    ['morning', '10:30', '11:30', 'TA – Từ vựng & BT T3', 'ENGLISH'],
    ['afternoon', '11:30', '13:00', 'Ăn trưa & nghỉ', 'ROUTINE'],
    ['afternoon', '13:00', '17:30', 'Bận việc cá nhân cả buổi chiều', 'ROUTINE'],
    ['afternoon', '17:30', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '19:00', 'Gọi NY (chặng 1)', 'LOVER'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:30', 'Gọi NY (chặng 2) & ngủ', 'LOVER'],
  ]),

  buildDay('2026-12-18', 'T6, 18/12', 1, 'Thiết kế Web (Móng 1)', [
    ['morning', '06:00', '06:15', 'Tập thể dục', 'ROUTINE'],
    ['morning', '06:15', '07:20', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:20', '07:30', 'Vào bàn nghe bài nhạc', 'ROUTINE'],
    ['morning', '07:30', '11:30', 'Thẻ HTML5 ngữ nghĩa, Table, Form & input', 'WEB'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Thực hành dựng trang HTML5, Table & Form hoàn chỉnh', 'WEB'],
    ['afternoon', '16:30', '17:30', 'TA – Từ vựng & BT T5', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Đọc sách giấy, giãn cơ & ngủ', 'ROUTINE'],
  ]),

  buildDay('2026-12-19', 'T7, 19/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng, chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Lên trường học sáng', 'ROUTINE', { isClass: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Logic mệnh đề, vị từ, quy nạp & đếm', 'TRR'],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T5', 'ENGLISH'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '19:00', 'Gọi NY (chặng 1)', 'LOVER'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:30', 'Gọi NY (chặng 2) & ngủ', 'LOVER'],
  ]),

  buildDay('2026-12-20', 'CN, 20/12', 1, 'KTMT (Móng 2)', [
    ['morning', '06:00', '06:15', 'Tập thể dục', 'ROUTINE'],
    ['morning', '06:15', '07:20', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:20', '07:30', 'Vào bàn nghe bài nhạc', 'ROUTINE'],
    ['morning', '07:30', '11:30', 'Cổng logic, mạch tổ hợp (MUX, bộ cộng) & tập lệnh MIPS cơ bản', 'KTMT'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Tổ chức bộ nhớ, Cache & ánh xạ trực tiếp', 'KTMT'],
    ['afternoon', '16:30', '17:30', 'TA – Từ vựng & BT T7', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Giãn cơ, đọc sách giấy & ngủ', 'ROUTINE'],
  ]),

  buildDay('2026-12-21', 'T2, 21/12', 1, 'Thiết kế Web (Móng 2)', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY (tuần gọi sáng)', 'LOVER'],
    ['morning', '08:30', '11:30', 'CSS Box Model, Flexbox, Grid & layout', 'WEB'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'JS cơ bản: DOM, sự kiện & kiểm tra Form', 'WEB'],
    ['afternoon', '16:30', '17:30', 'TA – Hoàn tất BT T7', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Tự code 1 trang đăng ký có validation JS', 'WEB'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Đọc sách giấy, giãn cơ & ngủ', 'ROUTINE'],
  ]),

  buildDay('2026-12-22', 'T3, 22/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Quan hệ hai ngôi, tương đương & thứ tự', 'TRR'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '17:00', 'Đại số Bool, bìa Karnaugh & tối thiểu hóa hàm', 'TRR'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '18:50', 'TA – Ôn từ vựng trước lớp', 'ENGLISH'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:15', 'Ngủ', 'ROUTINE'],
  ]),

  buildDay('2026-12-23', 'T4, 23/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Đồ thị Euler, Hamilton & đường đi ngắn nhất', 'TRR'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Cây, cây khung nhỏ nhất (Kruskal, Prim)', 'TRR'],
    ['afternoon', '16:30', '17:30', 'TA – Từ vựng & BT T3', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Làm bài tập tổng hợp Đồ thị & Cây', 'TRR'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Đọc sách giấy, giãn cơ & ngủ', 'ROUTINE'],
  ]),

  buildDay('2026-12-24', 'T5, 24/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Giải đề thi thử Toán rời rạc số 1 (bấm giờ)', 'TRR', { isMockTest: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Chấm điểm & sửa chi tiết câu sai đề 1', 'TRR', { isMistakeReview: true }],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T3', 'ENGLISH'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '18:50', 'TA – Ôn từ vựng trước lớp', 'ENGLISH'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:15', 'Ngủ', 'ROUTINE'],
  ]),

  buildDay('2026-12-25', 'T6, 25/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Giải đề thi thử Toán rời rạc số 2 (bấm giờ)', 'TRR', { isMockTest: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Sửa đề 2 + luyện chứng minh & đếm', 'TRR', { isMistakeReview: true }],
    ['afternoon', '16:30', '17:30', 'TA – Từ vựng & BT T5', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Chốt sổ tay công thức & khung mã giả', 'TRR', { isMistakeReview: true }],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Đọc sách giấy, giãn cơ & ngủ', 'ROUTINE'],
  ]),

  buildDay('2026-12-26', 'T7, 26/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Giải đề thi thử Toán rời rạc số 3 (bấm giờ)', 'TRR', { isMockTest: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Rà soát toàn bộ dạng bài từng chương', 'TRR'],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T5', 'ENGLISH'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '18:50', 'TA – Ôn từ vựng trước lớp', 'ENGLISH'],
    ['evening', '19:00', '21:45', 'Học TA (Buổi 23) + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:15', 'Ngủ', 'ROUTINE'],
  ]),

  buildDay('2026-12-27', 'CN, 27/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Giải lại toàn bộ câu sai trong 3 đề thử', 'TRR', { isMistakeReview: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Ôn định nghĩa, điều kiện Euler/Hamilton, cây khung', 'TRR'],
    ['afternoon', '16:30', '17:30', 'TA – Từ vựng & BT T7', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Luyện trình bày sạch tránh trừ điểm', 'TRR'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Giãn cơ, đọc sách giấy & ngủ', 'ROUTINE'],
  ]),

  buildDay('2026-12-28', 'T2, 28/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '06:15', 'Tập thể dục', 'ROUTINE'],
    ['morning', '06:15', '07:20', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:20', '07:30', 'Vào bàn nghe bài nhạc', 'ROUTINE'],
    ['morning', '07:30', '11:30', 'Tổng rà soát nhẹ nhàng sổ tay công thức & mã giả', 'TRR'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Xem lại các lỗi hay nhầm dấu/điều kiện', 'TRR', { isMistakeReview: true }],
    ['afternoon', '16:00', '16:30', 'TA – Ôn từ vựng ngắn (30p)', 'ENGLISH'],
    ['afternoon', '16:30', '18:30', 'Nghỉ ngơi hoàn toàn & ăn chiều', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY (tuần gọi tối)', 'LOVER'],
    ['evening', '20:30', '21:00', 'Chuẩn bị đồ thi phòng 204DN', 'ROUTINE'],
    ['evening', '21:30', '22:00', 'Đi ngủ sớm', 'ROUTINE'],
  ]),

  // ==================== CHẶNG 2 (29/12/2026 – 04/01/2027) ====================
  buildDay('2026-12-29', 'T3, 29/12', 2, 'TRR → OOP', [
    ['morning', '06:00', '07:30', 'Ăn sáng, lên trường', 'ROUTINE'],
    ['morning', '08:30', '10:30', 'THI TOÁN RỜI RẠC (Phòng 204DN)', 'EXAM', { relatedExam: 'TRR', isExam: true }],
    ['afternoon', '11:00', '14:00', 'Ăn trưa & ngủ bù hồi sức', 'ROUTINE'],
    ['afternoon', '14:00', '16:00', 'OOP: Class, Object, Constructor, Destructor', 'OOP'],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T7', 'ENGLISH'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '19:00', 'Gọi NY (chặng 1)', 'LOVER'],
    ['evening', '19:00', '21:45', 'Học TA (Buổi 24) + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:30', 'Gọi NY (chặng 2) & ngủ', 'LOVER'],
  ]),

  buildDay('2026-12-30', 'T4, 30/12', 2, 'OOP', [
    ['morning', '06:00', '06:15', 'Tập thể dục', 'ROUTINE'],
    ['morning', '06:15', '07:20', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:20', '07:30', 'Vào bàn nghe bài nhạc', 'ROUTINE'],
    ['morning', '07:30', '11:30', 'Kế thừa đơn/đa mức, phạm vi truy cập & hàm tạo/hủy', 'OOP'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Đa hình động, hàm ảo, thuần ảo & lớp trừu tượng', 'OOP'],
    ['afternoon', '16:30', '17:30', 'TA – Từ vựng & BT T3', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Đọc sách giấy, giãn cơ & ngủ', 'ROUTINE'],
  ]),

  buildDay('2026-12-31', 'T5, 31/12', 2, 'OOP', [
    ['morning', '06:00', '06:15', 'Tập thể dục', 'ROUTINE'],
    ['morning', '06:15', '07:20', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:20', '07:30', 'Vào bàn nghe bài nhạc', 'ROUTINE'],
    ['morning', '07:30', '11:30', 'Nạp chồng toán tử (<<, >>, +, -, ==, =) chuẩn cú pháp', 'OOP'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Con trỏ trong lớp, cấp phát động & sao chép sâu', 'OOP'],
    ['afternoon', '16:30', '17:30', 'TA – BT T3 + chép chính tả', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY (TA nghỉ)', 'LOVER'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Nghỉ ngơi tối Tất niên & ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-01', 'T6, 01/01', 2, 'Tư tưởng HCM (Gạch khung)', [
    ['morning', '06:00', '06:15', 'Tập thể dục', 'ROUTINE'],
    ['morning', '06:15', '07:20', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:20', '07:30', 'Vào bàn nghe bài nhạc', 'ROUTINE'],
    ['morning', '07:30', '11:30', 'Đọc đề cương Chương 1–3, gạch từ khóa & lập sơ đồ tư duy', 'TTHCM'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Đọc Chương 4–6, lập sơ đồ & note mốc lịch sử/tác phẩm', 'TTHCM'],
    ['afternoon', '16:30', '17:30', 'TA – Ôn từ vựng P1–2 & 5–6', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Nghỉ ngơi dịp Tết Dương lịch & ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-02', 'T7, 02/01', 2, 'OOP', [
    ['morning', '06:00', '06:15', 'Tập thể dục', 'ROUTINE'],
    ['morning', '06:15', '07:20', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:20', '07:30', 'Vào bàn nghe bài nhạc', 'ROUTINE'],
    ['morning', '07:30', '11:30', 'Template, STL (vector), ngoại lệ & Giải đề OOP số 1', 'OOP', { isMockTest: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Sửa kỹ lỗi đề 1 & làm câu hỏi lý thuyết ngắn', 'OOP', { isMistakeReview: true }],
    ['afternoon', '16:30', '17:30', 'TA – Chép chính tả P2–3', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY (TA nghỉ)', 'LOVER'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Đọc sách giấy, giãn cơ & ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-03', 'CN, 03/01', 2, 'OOP', [
    ['morning', '06:00', '06:15', 'Tập thể dục', 'ROUTINE'],
    ['morning', '06:15', '07:20', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:20', '07:30', 'Vào bàn nghe bài nhạc', 'ROUTINE'],
    ['morning', '07:30', '11:30', 'Giải đề thi OOP năm trước số 2 & số 3 (bấm giờ)', 'OOP', { isMockTest: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Tổng hợp khung code mẫu chuẩn (kế thừa, đa hình)', 'OOP', { isMistakeReview: true }],
    ['afternoon', '16:30', '17:30', 'TA – Ôn từ vựng trước lớp', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Đọc sách giấy, chốt lịch tuần & ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-04', 'T2, 04/01', 2, 'OOP', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY (tuần gọi sáng)', 'LOVER'],
    ['morning', '08:30', '11:30', 'Tổng ôn 4 tính chất OOP & viết tay khung code mẫu', 'OOP'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Đọc lại các bài code mẫu quan trọng nhất', 'OOP'],
    ['afternoon', '16:00', '16:30', 'TA – Ôn từ vựng ngắn (30p)', 'ENGLISH'],
    ['afternoon', '16:30', '18:30', 'Ăn chiều & nghỉ ngơi', 'ROUTINE'],
    ['evening', '18:30', '19:30', 'Chuẩn bị đồ thi phòng P203E7', 'ROUTINE'],
    ['evening', '20:00', '20:30', 'Đặt 2 báo thức (05h30) & đi ngủ sớm', 'ROUTINE'],
  ]),

  // ==================== CHẶNG 3 (05/01 – 07/01/2027) ====================
  buildDay('2027-01-05', 'T3, 05/01', 3, 'OOP → TTHCM', [
    ['morning', '05:30', '06:30', 'Ăn sáng, lên trường', 'ROUTINE'],
    ['morning', '07:00', '09:00', 'THI LẬP TRÌNH HĐT (Phòng P203E7)', 'EXAM', { relatedExam: 'OOP', isExam: true }],
    ['morning', '09:30', '11:30', 'Nghỉ ngơi, ăn trưa sớm', 'ROUTINE'],
    ['afternoon', '11:30', '13:30', 'Ngủ trưa hồi sức', 'ROUTINE'],
    ['afternoon', '13:30', '17:00', 'TTHCM: Học thuộc sơ đồ ý chính Chương 1–3', 'TTHCM'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '18:50', 'Gọi NY (bù cho sáng thi 7h00)', 'LOVER'],
    ['evening', '19:00', '21:45', 'Học TA (Buổi 25) + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:15', 'Ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-06', 'T4, 06/01', 3, 'Tư tưởng HCM', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Học thuộc sơ đồ ý chính Chương 4–6', 'TTHCM'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Luyện viết mở bài, chuyển ý & liên hệ thực tiễn', 'TTHCM'],
    ['afternoon', '16:30', '17:30', 'TA – Từ vựng & BT T3', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Tự nhẩm dàn ý 6 chương không nhìn tài liệu', 'TTHCM'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Đọc sách giấy, giãn cơ & ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-07', 'T5, 07/01', 3, 'Tư tưởng HCM', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Tự kiểm tra: viết nhanh dàn ý 10 câu trọng tâm', 'TTHCM'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Rà mốc thời gian, tên tác phẩm & câu nói kinh điển', 'TTHCM'],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T3', 'ENGLISH'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '18:50', 'Đọc nhẩm dàn ý lần cuối', 'TTHCM'],
    ['evening', '19:00', '21:45', 'Học TA (Buổi 26) + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:15', 'Chuẩn bị đồ thi 201DN & ngủ', 'ROUTINE'],
  ]),

  // ==================== CHẶNG 4 (08/01 – 15/01/2027) ====================
  buildDay('2027-01-08', 'T6, 08/01', 4, 'TTHCM → Web', [
    ['morning', '05:30', '06:30', 'Ăn sáng, lên trường', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'THI TƯ TƯỞNG HCM (Phòng 201DN)', 'EXAM', { relatedExam: 'TTHCM', isExam: true }],
    ['morning', '09:00', '11:30', 'Nghỉ ngơi, ăn trưa sớm', 'ROUTINE'],
    ['afternoon', '11:30', '13:30', 'Ngủ trưa hồi sức', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Thiết kế Web: Ôn HTML5, Form, Table, CSS Selector', 'WEB'],
    ['afternoon', '16:30', '17:30', 'TA – Từ vựng & BT T5', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY (bù cho sáng thi 7h00)', 'LOVER'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Đọc sách giấy, giãn cơ & ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-09', 'T7, 09/01', 4, 'KTMT (Chuyên sâu 3)', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Bài tập biểu diễn số, phép toán ALU, mạch tổ hợp', 'KTMT'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '14:45', 'Ôn nhanh Flip-Flop & bộ đếm', 'KTMT'],
    ['afternoon', '14:45', '16:30', 'TA – Bổ trợ Nghe Đọc online', 'ENGLISH', { isClass: true }],
    ['afternoon', '16:30', '18:00', 'Nghỉ mắt, ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '18:50', 'TA – Xem mẹo Part 4', 'ENGLISH'],
    ['evening', '19:00', '21:45', 'Học TA (Buổi 27) + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:15', 'Ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-10', 'CN, 10/01', 4, 'Thiết kế Web', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'CSS nâng cao: Flexbox, Grid, Position, Responsive', 'WEB'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Dựng hoàn chỉnh trang chủ + trang sản phẩm', 'WEB'],
    ['afternoon', '16:30', '17:30', 'TA (Ôn Test) – Audio & bẫy P1–2', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Kiểm tra & sửa lỗi vỡ giao diện Responsive', 'WEB', { isMistakeReview: true }],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Giãn cơ, đọc sách giấy & ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-11', 'T2, 11/01', 4, 'KTMT (Chuyên sâu 4)', [
    ['morning', '06:00', '06:15', 'Tập thể dục', 'ROUTINE'],
    ['morning', '06:15', '07:20', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:20', '07:30', 'Vào bàn nghe bài nhạc', 'ROUTINE'],
    ['morning', '07:30', '11:30', 'Bài tập chuyển đổi C sang MIPS/Assembly & tính địa chỉ', 'KTMT'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Bài tập bộ nhớ Cache (Tag/Index/Offset, Hit/Miss)', 'KTMT'],
    ['afternoon', '16:30', '17:30', 'TA (Ôn Test) – Đọc câu hỏi P3–4', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY (tuần gọi tối)', 'LOVER'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Đọc sách giấy, thư giãn & ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-12', 'T3, 12/01', 4, 'Thiết kế Web', [
    ['morning', '06:00', '06:15', 'Tập thể dục', 'ROUTINE'],
    ['morning', '06:15', '07:20', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:20', '07:30', 'Vào bàn nghe bài nhạc', 'ROUTINE'],
    ['morning', '07:30', '11:30', 'JS: thao tác DOM, bắt sự kiện, xử lý mảng/chuỗi', 'WEB'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '17:00', 'Luyện Form Validation bằng JS & Regex', 'WEB'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '19:00', 'Gọi NY (chặng 1)', 'LOVER'],
    ['evening', '19:00', '21:45', 'Học TA (Buổi 28) + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:30', 'Gọi NY (chặng 2) & ngủ', 'LOVER'],
  ]),

  buildDay('2027-01-13', 'T4, 13/01', 4, 'Thiết kế Web', [
    ['morning', '06:00', '06:15', 'Tập thể dục', 'ROUTINE'],
    ['morning', '06:15', '07:20', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:20', '07:30', 'Vào bàn nghe bài nhạc', 'ROUTINE'],
    ['morning', '07:30', '11:30', 'Giải đề thi thử Thiết kế Web số 1 (code sạch)', 'WEB', { isMockTest: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Sửa đề 1 + ôn lý thuyết HTTP, client-server', 'WEB', { isMistakeReview: true }],
    ['afternoon', '16:30', '17:30', 'TA (Ôn Test) – Bấm giờ P5–6 & P7', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Đọc sách giấy, thư giãn & ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-14', 'T5, 14/01', 4, 'Thiết kế Web', [
    ['morning', '06:00', '06:15', 'Tập thể dục', 'ROUTINE'],
    ['morning', '06:15', '07:20', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:20', '07:30', 'Vào bàn nghe bài nhạc', 'ROUTINE'],
    ['morning', '07:30', '11:30', 'Giải đề thi thử Thiết kế Web số 2 (bấm giờ)', 'WEB', { isMockTest: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Sửa đề 2 + luyện đoạn code JS hay gặp', 'WEB', { isMistakeReview: true }],
    ['afternoon', '16:00', '16:30', 'TA – Chiến thuật chia giờ Test', 'ENGLISH'],
    ['afternoon', '16:30', '18:00', 'Nghỉ mắt, ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '19:00', 'Gọi NY (chặng 1)', 'LOVER'],
    ['evening', '19:00', '21:45', 'Thi thử Full Test 450 RL + di chuyển', 'ENGLISH', { isMockTest: true, isClass: true }],
    ['evening', '21:45', '22:30', 'Gọi NY (chặng 2) & ngủ', 'LOVER'],
  ]),

  buildDay('2027-01-15', 'T6, 15/01', 4, 'Thiết kế Web', [
    ['morning', '06:00', '06:15', 'Tập thể dục', 'ROUTINE'],
    ['morning', '06:15', '07:20', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:20', '07:30', 'Vào bàn nghe bài nhạc', 'ROUTINE'],
    ['morning', '07:30', '11:30', 'Tổng ôn toàn bộ thẻ HTML, thuộc tính CSS & hàm JS', 'WEB'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Rà soát sổ tay lỗi sai lần cuối', 'WEB', { isMistakeReview: true }],
    ['afternoon', '16:00', '16:30', 'TA – Ôn từ vựng ngắn (30p)', 'ENGLISH'],
    ['afternoon', '16:30', '18:30', 'Nghỉ ngơi hoàn toàn & ăn chiều', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '21:00', 'Chuẩn bị đồ thi phòng P206E7', 'ROUTINE'],
    ['evening', '21:30', '22:00', 'Đi ngủ sớm', 'ROUTINE'],
  ]),

  // ==================== CHẶNG 5 (16/01 – 19/01/2027) ====================
  buildDay('2027-01-16', 'T7, 16/01', 5, 'Web → KTMT', [
    ['morning', '06:00', '07:30', 'Ăn sáng, lên trường', 'ROUTINE'],
    ['morning', '08:30', '10:30', 'THI THIẾT KẾ WEB (Phòng P206E7)', 'EXAM', { relatedExam: 'WEB', isExam: true }],
    ['morning', '11:00', '11:30', 'Về phòng nghỉ ngơi', 'ROUTINE'],
    ['afternoon', '11:30', '14:00', 'Ăn trưa & ngủ bù hồi sức', 'ROUTINE'],
    ['afternoon', '14:00', '17:00', 'KTMT: Công thức hiệu suất CPU, CPI, MIPS', 'KTMT'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '19:00', 'Gọi NY (chặng 1)', 'LOVER'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:30', 'Gọi NY (chặng 2) & ngủ', 'LOVER'],
  ]),

  buildDay('2027-01-17', 'CN, 17/01', 5, 'KTMT', [
    ['morning', '06:00', '06:15', 'Tập thể dục', 'ROUTINE'],
    ['morning', '06:15', '07:20', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:20', '07:30', 'Vào bàn nghe bài nhạc', 'ROUTINE'],
    ['morning', '07:30', '11:30', 'Đường dữ liệu Datapath, tín hiệu điều khiển & Pipeline', 'KTMT'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Xung đột dữ liệu (Forwarding, Stall) & rẽ nhánh', 'KTMT'],
    ['afternoon', '16:30', '17:30', 'TA – Từ vựng & BT T7', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Giãn cơ, đọc sách giấy & ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-18', 'T2, 18/01', 5, 'KTMT', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY (tuần gọi sáng)', 'LOVER'],
    ['morning', '08:30', '11:30', 'Bộ nhớ ảo, bảng trang, TLB & Giải đề KTMT số 1', 'KTMT', { isMockTest: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Giải đề thi thử KTMT số 2 + sửa lỗi tính toán', 'KTMT', { isMockTest: true, isMistakeReview: true }],
    ['afternoon', '16:30', '17:30', 'TA – Hoàn tất BT T7', 'ENGLISH'],
    ['afternoon', '17:30', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Tóm tắt toàn bộ công thức ra 2 mặt giấy A4', 'KTMT', { isMistakeReview: true }],
    ['evening', '20:30', '20:50', 'Đóng sách vở, nhắm mắt nghe audio TOEIC Part 1–2', 'ENGLISH'],
    ['evening', '20:50', '22:00', 'Thư giãn, chuẩn bị đồ thi & ngủ sớm', 'ROUTINE'],
  ]),

  buildDay('2027-01-19', 'T3, 19/01', 5, 'KTMT (Về đích)', [
    ['morning', '06:00', '07:00', 'Ăn sáng, VSCN', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '10:30', 'Đọc tờ tóm tắt 2 mặt A4 & làm lại 3 bài tiêu biểu', 'KTMT'],
    ['morning', '10:30', '11:15', 'Đóng sách vở, thư giãn', 'ROUTINE'],
    ['afternoon', '11:15', '12:15', 'Ăn trưa nhẹ, lên trường', 'ROUTINE'],
    ['afternoon', '13:00', '15:00', 'THI KIẾN TRÚC & TỔ CHỨC MT (Phòng 402DN)', 'EXAM', { relatedExam: 'KTMT', isExam: true }],
    ['evening', '19:00', '21:45', 'Chính thức xong 5 môn! Học TA nhẹ nhàng rồi chuẩn bị nghỉ Tết', 'ENGLISH', { isClass: true }],
  ]),
];

export const ALL_BLOCKS: TaskBlock[] = SCHEDULE_DAYS.flatMap((d) => d.blocks);
