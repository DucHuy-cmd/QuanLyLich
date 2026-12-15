import type { DaySchedule, ExamInfo, PhaseInfo, SessionPeriod, SubjectCode, TaskBlock } from '../types';

export const STUDENT_INFO = {
  name: 'Lê Võ Đức Huy',
  mssv: '6651071098',
  className: 'CNTT K66 – UTC2',
  strategy: 'Cuốn chiếu 1 môn/ngày & rải sớm môn yếu',
  period: '15/12/2026 – 19/01/2027',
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
    prepDays: 8.5,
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
    prepDays: 7.0,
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
    prepDays: 7.5,
    isWeakSubject: true,
    color: '#f97316',
  },
];

export const PHASES: PhaseInfo[] = [
  {
    id: 1,
    title: 'Chặng 1: Toán Rời Rạc & Xây Móng Sớm KTMT, Thiết Kế Web',
    startDate: '2026-12-15',
    endDate: '2026-12-28',
    note: 'Khung 06h00–07h00 cố định ăn sáng. Tuần 15–20/12 gọi NY buổi tối và còn 2 buổi lên trường cuối kỳ (chiều T6 18/12, sáng T7 19/12). Từ T2 21/12 chuyển sang gọi NY buổi sáng (07h00–08h30).',
  },
  {
    id: 2,
    title: 'Chặng 2: Dứt Điểm OOP & Gạch Khung Tư Tưởng HCM',
    startDate: '2026-12-29',
    endDate: '2027-01-04',
    note: 'Khung 06h00–07h00 cố định ăn sáng. Trung tâm tiếng Anh nghỉ 4 buổi (29/12 – 04/01). Duy trì 60p/ngày ôn tổng hợp từ vựng & luyện chép chính tả. Ngày 01/01 cắt trọn 1 ngày lập sơ đồ tư duy Tư tưởng HCM.',
  },
  {
    id: 3,
    title: 'Chặng 3: Dứt Điểm Tư Tưởng Hồ Chí Minh',
    startDate: '2027-01-05',
    endDate: '2027-01-07',
    note: 'Trung tâm tiếng Anh học lại từ tối T3 (05/01). Sáng 05/01 thi OOP lúc 07h00 nên dậy sớm 05h30 ăn sáng nhẹ và dời cuộc gọi NY sang khung 18h00–18h50.',
  },
  {
    id: 4,
    title: 'Chặng 4: Tách Ngày Chuyên Sâu Thiết Kế Web & KTMT',
    startDate: '2027-01-08',
    endDate: '2027-01-15',
    note: 'Khung 06h00–07h00 cố định ăn sáng. Cắt 2 ngày trọn vẹn (09/01 và 11/01) cho KTMT xen giữa 5.5 ngày dứt điểm Thiết kế Web. Từ T2 11/01 đổi lại lịch gọi NY buổi tối (18h30–20h30).',
  },
  {
    id: 5,
    title: 'Chặng 5: All-In Kiến Trúc & Tổ Chức Máy Tính',
    startDate: '2027-01-16',
    endDate: '2027-01-19',
    note: 'Khung 06h00–07h00 cố định ăn sáng. Sau khi thi xong Thiết kế Web sáng 16/01, dồn 100% lực cho KTMT (thi 13h00 chiều 19/01) và vẫn hoàn tất trọn vẹn 2 tiếng tiếng Anh của buổi T7 cuối cùng.',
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
  // ==================== CHẶNG 1 (15/12 – 28/12/2026) ====================
  buildDay('2026-12-15', 'T3, 15/12', 1, 'Chuẩn bị', [
    ['afternoon', '17:00', '18:00', 'Ăn chiều, gom đề cương & tài liệu 5 môn theo thứ tự thi', 'ROUTINE'],
    ['evening', '18:00', '19:00', 'Gọi NY (chặng 1)', 'LOVER'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:30', 'Gọi NY (chặng 2) & ngủ', 'LOVER'],
  ]),

  buildDay('2026-12-16', 'T4, 16/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Logic mệnh đề, logic vị từ, tập hợp & ánh xạ', 'TRR'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Nguyên lý đếm, chỉnh hợp, tổ hợp, quy nạp', 'TRR'],
    ['afternoon', '16:00', '17:00', 'TA – Từ vựng & BT T3', 'ENGLISH'],
    ['afternoon', '17:00', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '21:45', 'Làm bài tập chương Logic & Đếm', 'TRR'],
    ['evening', '21:45', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2026-12-17', 'T5, 17/12', 1, 'KTMT (Móng 1)', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Hệ đếm, số nguyên có dấu (bù 2) & dấu phẩy động IEEE 754', 'KTMT'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Cổng logic, mạch tổ hợp (bộ cộng, MUX) & tuần tự', 'KTMT'],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T3', 'ENGLISH'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '19:00', 'Gọi NY (chặng 1)', 'LOVER'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:30', 'Gọi NY (chặng 2) & ngủ', 'LOVER'],
  ]),

  buildDay('2026-12-18', 'T6, 18/12', 1, 'Thiết kế Web (Móng 1)', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:15', 'Hệ thống thẻ HTML5 ngữ nghĩa, Table, Form & input', 'WEB'],
    ['afternoon', '11:15', '12:30', 'Ăn trưa, nghỉ nhanh', 'ROUTINE'],
    ['afternoon', '12:30', '17:15', 'Lên trường học chiều', 'ROUTINE', { isClass: true }],
    ['afternoon', '17:15', '18:30', 'Về phòng, ăn chiều', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '21:30', 'TA – Từ vựng & BT T5', 'ENGLISH'],
    ['evening', '21:30', '22:00', 'Xem bài trên lớp & ngủ', 'WEB'],
  ]),

  buildDay('2026-12-19', 'T7, 19/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Lên trường học sáng', 'ROUTINE', { isClass: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Quan hệ hai ngôi, tương đương & thứ tự', 'TRR'],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T5', 'ENGLISH'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '19:00', 'Gọi NY (chặng 1)', 'LOVER'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:30', 'Gọi NY (chặng 2) & ngủ', 'LOVER'],
  ]),

  buildDay('2026-12-20', 'CN, 20/12', 1, 'KTMT (Móng 2)', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Tập lệnh, thanh ghi, chế độ địa chỉ & dịch lệnh MIPS cơ bản', 'KTMT'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Tổ chức bộ nhớ, nguyên lý Cache & ánh xạ trực tiếp', 'KTMT'],
    ['afternoon', '16:00', '17:00', 'TA – Từ vựng & BT T7', 'ENGLISH'],
    ['afternoon', '17:00', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '21:45', 'Note các dạng bài lớn KTMT', 'KTMT', { isMistakeReview: true }],
    ['evening', '21:45', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2026-12-21', 'T2, 21/12', 1, 'Thiết kế Web (Móng 2)', [
    ['morning', '06:00', '07:00', 'Ăn sáng', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY (tuần gọi sáng)', 'LOVER'],
    ['morning', '08:30', '11:30', 'CSS Box Model, Flexbox, Grid & layout', 'WEB'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'JS cơ bản: biến, hàm, thao tác DOM & sự kiện', 'WEB'],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T7', 'ENGLISH'],
    ['afternoon', '17:00', '18:15', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:15', '20:30', 'Code 1 trang đăng ký có kiểm tra JS', 'WEB'],
    ['evening', '20:30', '21:45', 'Note thuộc tính CSS/JS hay quên', 'WEB', { isMistakeReview: true }],
    ['evening', '21:45', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2026-12-22', 'T3, 22/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Đại số Bool, bìa Karnaugh & tối thiểu hóa hàm', 'TRR'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '17:00', 'Lý thuyết đồ thị: liên thông, Euler, Hamilton', 'TRR'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '18:50', 'TA – Ôn từ vựng trước lớp', 'ENGLISH'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:15', 'Vệ sinh cá nhân & ngủ', 'ROUTINE'],
  ]),

  buildDay('2026-12-23', 'T4, 23/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Thuật toán đường đi ngắn nhất (Dijkstra, Floyd)', 'TRR'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Cây, cây khung nhỏ nhất (Kruskal, Prim) & duyệt cây', 'TRR'],
    ['afternoon', '16:00', '17:00', 'TA – Từ vựng & BT T3', 'ENGLISH'],
    ['afternoon', '17:00', '18:15', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:15', '21:30', 'Làm bài tập tổng hợp Đồ thị & Cây', 'TRR'],
    ['evening', '21:30', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2026-12-24', 'T5, 24/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Giải đề thi thử Toán rời rạc số 1 (bấm giờ)', 'TRR', { isMockTest: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Chấm điểm & sửa chi tiết câu sai đề 1', 'TRR', { isMistakeReview: true }],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T3', 'ENGLISH'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '18:50', 'TA – Ôn từ vựng trước lớp', 'ENGLISH'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:15', 'Vệ sinh cá nhân & ngủ', 'ROUTINE'],
  ]),

  buildDay('2026-12-25', 'T6, 25/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Giải đề thi thử Toán rời rạc số 2 (bấm giờ)', 'TRR', { isMockTest: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Luyện chứng minh quy nạp & đếm nâng cao', 'TRR'],
    ['afternoon', '16:00', '17:00', 'TA – Từ vựng & BT T5', 'ENGLISH'],
    ['afternoon', '17:00', '18:15', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:15', '21:30', 'Sửa đề 2 + chuẩn hóa cách trình bày', 'TRR', { isMistakeReview: true }],
    ['evening', '21:30', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2026-12-26', 'T7, 26/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Giải đề thi thử Toán rời rạc số 3 (bấm giờ)', 'TRR', { isMockTest: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Rà soát toàn bộ dạng bài từng chương', 'TRR'],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T5', 'ENGLISH'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '18:50', 'TA – Ôn từ vựng trước lớp', 'ENGLISH'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:15', 'Vệ sinh cá nhân & ngủ', 'ROUTINE'],
  ]),

  buildDay('2026-12-27', 'CN, 27/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Giải lại toàn bộ câu từng sai trong 3 đề thử', 'TRR', { isMistakeReview: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Ôn định nghĩa, điều kiện Euler/Hamilton, cây khung', 'TRR'],
    ['afternoon', '16:00', '17:00', 'TA – Từ vựng & BT T7', 'ENGLISH'],
    ['afternoon', '17:00', '18:15', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:15', '21:30', 'Chốt sổ tay công thức Toán rời rạc', 'TRR', { isMistakeReview: true }],
    ['evening', '21:30', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2026-12-28', 'T2, 28/12', 1, 'Toán rời rạc', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Tổng rà soát nhẹ nhàng, luyện trình bày sạch tránh mất điểm vặt', 'TRR'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Xem lại sổ tay lỗi sai lần cuối', 'TRR', { isMistakeReview: true }],
    ['afternoon', '16:30', '17:00', 'TA – Ôn từ vựng ngắn (30p)', 'ENGLISH'],
    ['afternoon', '17:00', '18:30', 'Ăn chiều & nghỉ ngơi', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY (tuần gọi tối)', 'LOVER'],
    ['evening', '20:30', '21:15', 'Chuẩn bị đồ thi, check phòng 204DN', 'ROUTINE'],
    ['evening', '21:30', '22:00', 'Đi ngủ sớm giữ sức', 'ROUTINE'],
  ]),

  // ==================== CHẶNG 2 (29/12/2026 – 04/01/2027) ====================
  buildDay('2026-12-29', 'T3, 29/12', 2, 'TRR → OOP', [
    ['morning', '06:00', '07:00', 'Ăn sáng, chuẩn bị', 'ROUTINE'],
    ['morning', '07:30', '08:15', 'Di chuyển lên trường', 'ROUTINE'],
    ['morning', '08:30', '10:30', 'THI TOÁN RỜI RẠC (Phòng 204DN)', 'EXAM', { relatedExam: 'TRR', isExam: true }],
    ['afternoon', '11:00', '14:00', 'Ăn trưa & ngủ bù hồi sức', 'ROUTINE'],
    ['afternoon', '14:00', '16:15', 'OOP: Class, Object, Constructor, Destructor', 'OOP'],
    ['afternoon', '16:15', '17:15', 'TA – Hoàn tất BT T7', 'ENGLISH'],
    ['afternoon', '17:15', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY (TA nghỉ)', 'LOVER'],
    ['evening', '20:30', '21:45', 'Code bài quản lý đối tượng cơ bản', 'OOP'],
    ['evening', '21:45', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2026-12-30', 'T4, 30/12', 2, 'OOP', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Kế thừa đơn/đa mức, phạm vi truy cập & hàm tạo/hủy', 'OOP'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Đa hình động, hàm ảo, hàm thuần ảo & lớp trừu tượng', 'OOP'],
    ['afternoon', '16:00', '17:00', 'TA – Từ vựng P1–2 + chép chính tả', 'ENGLISH'],
    ['afternoon', '17:00', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '21:45', 'Code bài tập đa hình các lớp kế thừa', 'OOP'],
    ['evening', '21:45', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2026-12-31', 'T5, 31/12', 2, 'OOP', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Nạp chồng toán tử (<<, >>, +, -, ==, =) chuẩn cú pháp', 'OOP'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Con trỏ trong lớp, cấp phát động & sao chép sâu', 'OOP'],
    ['afternoon', '16:00', '17:00', 'TA – Ôn từ vựng Part 5–6', 'ENGLISH'],
    ['afternoon', '17:00', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY (TA nghỉ)', 'LOVER'],
    ['evening', '20:30', '21:45', 'Code lớp chuỗi/mảng động tự cài đặt', 'OOP'],
    ['evening', '21:45', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2027-01-01', 'T6, 01/01', 2, 'Tư tưởng HCM (Gạch khung)', [
    ['morning', '06:00', '07:00', 'Ăn sáng & nghỉ ngơi', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Đọc đề cương Chương 1–3, gạch từ khóa & lập sơ đồ tư duy', 'TTHCM'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Đọc Chương 4–6, lập sơ đồ & note mốc lịch sử/tác phẩm', 'TTHCM'],
    ['afternoon', '16:00', '17:00', 'TA – Chép chính tả Part 2', 'ENGLISH'],
    ['afternoon', '17:00', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '21:45', 'Nghỉ ngơi nhẹ dịp Tết Dương lịch', 'ROUTINE'],
    ['evening', '21:45', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2027-01-02', 'T7, 02/01', 2, 'OOP', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Template (hàm mẫu, lớp mẫu), STL cơ bản (vector) & ngoại lệ', 'OOP'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Giải đề thi OOP năm trước số 1 (bấm giờ)', 'OOP', { isMockTest: true }],
    ['afternoon', '16:00', '17:00', 'TA – Mini test Part 5–6', 'ENGLISH'],
    ['afternoon', '17:00', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY (TA nghỉ)', 'LOVER'],
    ['evening', '20:30', '21:45', 'Sửa kỹ lỗi cú pháp & bộ nhớ đề OOP 1', 'OOP', { isMistakeReview: true }],
    ['evening', '21:45', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2027-01-03', 'CN, 03/01', 2, 'OOP', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Giải đề thi OOP năm trước số 2 & số 3 (bấm giờ)', 'OOP', { isMockTest: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Ôn câu lý thuyết ngắn (nạp chồng vs ghi đè, this, friend)', 'OOP'],
    ['afternoon', '16:00', '17:00', 'TA – Ôn từ vựng trước lớp', 'ENGLISH'],
    ['afternoon', '17:00', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '21:45', 'Tổng hợp khung code mẫu chuẩn OOP', 'OOP', { isMistakeReview: true }],
    ['evening', '21:45', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2027-01-04', 'T2, 04/01', 2, 'OOP', [
    ['morning', '06:00', '07:00', 'Ăn sáng', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY (tuần gọi sáng)', 'LOVER'],
    ['morning', '08:30', '11:30', 'Tổng ôn toàn bộ 4 tính chất OOP & code mẫu', 'OOP'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Tập viết khung code chuẩn không cần IDE gợi ý', 'OOP'],
    ['afternoon', '16:30', '17:00', 'TA – Ôn từ vựng ngắn (30p)', 'ENGLISH'],
    ['afternoon', '17:00', '18:30', 'Ăn chiều & nghỉ ngơi', 'ROUTINE'],
    ['evening', '18:30', '20:00', 'Chuẩn bị đồ thi, check phòng P203E7', 'ROUTINE'],
    ['evening', '20:30', '21:00', 'Đặt 2 báo thức (05h30) & ngủ sớm', 'ROUTINE'],
  ]),

  // ==================== CHẶNG 3 (05/01 – 07/01/2027) ====================
  buildDay('2027-01-05', 'T3, 05/01', 3, 'OOP → TTHCM', [
    ['morning', '05:30', '06:30', 'Ăn sáng sớm, lên trường', 'ROUTINE'],
    ['morning', '07:00', '09:00', 'THI LẬP TRÌNH HĐT (Phòng P203E7)', 'EXAM', { relatedExam: 'OOP', isExam: true }],
    ['morning', '09:30', '11:30', 'Nghỉ ngơi, ăn trưa sớm', 'ROUTINE'],
    ['afternoon', '11:30', '13:30', 'Ngủ trưa hồi sức', 'ROUTINE'],
    ['afternoon', '13:30', '17:00', 'TTHCM: Học thuộc sơ đồ ý chính Chương 1–3', 'TTHCM'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '18:50', 'Gọi NY (bù cho sáng thi 7h00)', 'LOVER'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:15', 'Ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-06', 'T4, 06/01', 3, 'Tư tưởng HCM', [
    ['morning', '06:00', '07:00', 'Ăn sáng', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Học thuộc sơ đồ ý chính Chương 4–6', 'TTHCM'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Luyện viết mở bài, chuyển ý, liên hệ thực tiễn', 'TTHCM'],
    ['afternoon', '16:00', '17:00', 'TA – Từ vựng & BT T3', 'ENGLISH'],
    ['afternoon', '17:00', '18:15', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:15', '21:30', 'Tự nhẩm dàn ý 6 chương không nhìn tài liệu', 'TTHCM'],
    ['evening', '21:30', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2027-01-07', 'T5, 07/01', 3, 'Tư tưởng HCM', [
    ['morning', '06:00', '07:00', 'Ăn sáng', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Tự kiểm tra: viết nhanh dàn ý 10 câu trọng tâm', 'TTHCM'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Rà mốc thời gian, tên tác phẩm & câu nói kinh điển', 'TTHCM'],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T3', 'ENGLISH'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '18:50', 'Đọc nhẩm dàn ý lần cuối', 'TTHCM'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:15', 'Chuẩn bị đồ thi 201DN & ngủ', 'ROUTINE'],
  ]),

  // ==================== CHẶNG 4 (08/01 – 15/01/2027) ====================
  buildDay('2027-01-08', 'T6, 08/01', 4, 'TTHCM → Web', [
    ['morning', '05:30', '06:30', 'Ăn sáng sớm, lên trường', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'THI TƯ TƯỞNG HCM (Phòng 201DN)', 'EXAM', { relatedExam: 'TTHCM', isExam: true }],
    ['morning', '09:00', '11:30', 'Nghỉ ngơi, ăn trưa sớm', 'ROUTINE'],
    ['afternoon', '11:30', '13:30', 'Ngủ trưa hồi sức', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Thiết kế Web: Ôn HTML5, Form, Table, CSS Selector', 'WEB'],
    ['afternoon', '16:00', '17:00', 'TA – Từ vựng & BT T5', 'ENGLISH'],
    ['afternoon', '17:00', '18:15', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:15', '20:00', 'Gọi NY (bù cho sáng thi 7h00)', 'LOVER'],
    ['evening', '20:00', '21:45', 'Làm bài chia bố cục web cơ bản', 'WEB'],
    ['evening', '21:45', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2027-01-09', 'T7, 09/01', 4, 'KTMT (Chuyên sâu 3)', [
    ['morning', '06:00', '07:00', 'Ăn sáng', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'Bài tập biểu diễn số, phép toán ALU & mạch tổ hợp', 'KTMT'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Bài tập mạch tuần tự, Flip-Flop & bộ đếm', 'KTMT'],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T5', 'ENGLISH'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '18:50', 'TA – Ôn từ vựng trước lớp', 'ENGLISH'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:15', 'Vệ sinh cá nhân & ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-10', 'CN, 10/01', 4, 'Thiết kế Web', [
    ['morning', '06:00', '07:00', 'Ăn sáng', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:30', 'CSS nâng cao: Flexbox, Grid, Position, Responsive', 'WEB'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Dựng hoàn chỉnh trang chủ + trang sản phẩm', 'WEB'],
    ['afternoon', '16:00', '17:00', 'TA – Từ vựng & BT T7', 'ENGLISH'],
    ['afternoon', '17:00', '18:15', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:15', '21:30', 'Kiểm tra lỗi vỡ layout khi co giãn màn hình', 'WEB', { isMistakeReview: true }],
    ['evening', '21:30', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2027-01-11', 'T2, 11/01', 4, 'KTMT (Chuyên sâu 4)', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Bài tập chuyển đổi C sang MIPS/Assembly & tính địa chỉ', 'KTMT'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Bài tập bộ nhớ Cache (Tag/Index/Offset, Hit/Miss)', 'KTMT'],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T7', 'ENGLISH'],
    ['afternoon', '17:00', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY (tuần gọi tối)', 'LOVER'],
    ['evening', '20:30', '21:45', 'Tóm tắt công thức Cache & MIPS', 'KTMT', { isMistakeReview: true }],
    ['evening', '21:45', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2027-01-12', 'T3, 12/01', 4, 'Thiết kế Web', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'JS: thao tác DOM, bắt sự kiện, xử lý mảng/chuỗi', 'WEB'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '17:00', 'Luyện Form Validation bằng JS & Regex', 'WEB'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '19:00', 'Gọi NY (chặng 1)', 'LOVER'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:30', 'Gọi NY (chặng 2) & ngủ', 'LOVER'],
  ]),

  buildDay('2027-01-13', 'T4, 13/01', 4, 'Thiết kế Web', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Giải đề thi thử Thiết kế Web số 1 (code sạch)', 'WEB', { isMockTest: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Sửa đề 1 + ôn lý thuyết HTTP, client-server', 'WEB', { isMistakeReview: true }],
    ['afternoon', '16:00', '17:00', 'TA – Từ vựng & BT T3', 'ENGLISH'],
    ['afternoon', '17:00', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '21:45', 'Note các đoạn code mẫu JS hay gặp', 'WEB', { isMistakeReview: true }],
    ['evening', '21:45', '22:00', 'Nghe audio Part 1–2 & ngủ', 'ENGLISH'],
  ]),

  buildDay('2027-01-14', 'T5, 14/01', 4, 'Thiết kế Web', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Giải đề thi thử Thiết kế Web số 2 (bấm giờ)', 'WEB', { isMockTest: true }],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Giải đề thi thử Thiết kế Web số 3 + sửa lỗi', 'WEB', { isMockTest: true, isMistakeReview: true }],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T3', 'ENGLISH'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '19:00', 'Gọi NY (chặng 1)', 'LOVER'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:30', 'Gọi NY (chặng 2) & ngủ', 'LOVER'],
  ]),

  buildDay('2027-01-15', 'T6, 15/01', 4, 'Thiết kế Web', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Tổng ôn toàn bộ thẻ HTML, thuộc tính CSS & hàm JS chuẩn', 'WEB'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:30', 'Rà soát sổ tay lỗi sai lần cuối', 'WEB', { isMistakeReview: true }],
    ['afternoon', '16:30', '17:00', 'TA – Ôn từ vựng ngắn (30p)', 'ENGLISH'],
    ['afternoon', '17:00', '18:30', 'Ăn chiều & nghỉ ngơi', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '21:15', 'Chuẩn bị đồ thi phòng P206E7', 'ROUTINE'],
    ['evening', '21:30', '22:00', 'Đi ngủ sớm', 'ROUTINE'],
  ]),

  // ==================== CHẶNG 5 (16/01 – 19/01/2027) ====================
  buildDay('2027-01-16', 'T7, 16/01', 5, 'Web → KTMT', [
    ['morning', '06:00', '07:00', 'Ăn sáng, chuẩn bị', 'ROUTINE'],
    ['morning', '07:30', '08:15', 'Di chuyển lên trường', 'ROUTINE'],
    ['morning', '08:30', '10:30', 'THI THIẾT KẾ WEB (Phòng P206E7)', 'EXAM', { relatedExam: 'WEB', isExam: true }],
    ['afternoon', '11:00', '13:30', 'Về phòng ăn trưa & ngủ bù', 'ROUTINE'],
    ['afternoon', '13:30', '17:00', 'KTMT: Tổng ôn hiệu suất CPU, CPI, MIPS & thời gian thực thi', 'KTMT'],
    ['afternoon', '17:00', '18:00', 'Ăn chiều sớm', 'ROUTINE'],
    ['evening', '18:00', '19:00', 'Gọi NY (chặng 1)', 'LOVER'],
    ['evening', '19:00', '21:45', 'Học TA + di chuyển', 'ENGLISH', { isClass: true }],
    ['evening', '21:45', '22:30', 'Gọi NY (chặng 2) & ngủ', 'LOVER'],
  ]),

  buildDay('2027-01-17', 'CN, 17/01', 5, 'KTMT', [
    ['morning', '06:00', '07:00', 'Ăn sáng & chuẩn bị', 'ROUTINE'],
    ['morning', '07:00', '11:30', 'Đường dữ liệu Datapath, tín hiệu điều khiển & Pipeline', 'KTMT'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Bài tập xung đột dữ liệu (Forwarding, Stall) & rẽ nhánh', 'KTMT'],
    ['afternoon', '16:00', '17:00', 'TA – Từ vựng & BT T7', 'ENGLISH'],
    ['afternoon', '17:00', '18:30', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:30', '20:30', 'Gọi NY', 'LOVER'],
    ['evening', '20:30', '21:45', 'Giải đề thi thử KTMT số 1', 'KTMT', { isMockTest: true }],
    ['evening', '21:45', '22:00', 'Ngủ', 'ROUTINE'],
  ]),

  buildDay('2027-01-18', 'T2, 18/01', 5, 'KTMT', [
    ['morning', '06:00', '07:00', 'Ăn sáng', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY (tuần gọi sáng)', 'LOVER'],
    ['morning', '08:30', '11:30', 'Bộ nhớ ảo, bảng trang, TLB & ôn toàn bộ dạng Cache', 'KTMT'],
    ['afternoon', '11:30', '13:30', 'Ăn trưa & ngủ trưa', 'ROUTINE'],
    ['afternoon', '13:30', '16:00', 'Giải đề thi thử KTMT số 2 & số 3 (bấm giờ)', 'KTMT', { isMockTest: true }],
    ['afternoon', '16:00', '17:00', 'TA – Hoàn tất BT T7', 'ENGLISH'],
    ['afternoon', '17:00', '18:15', 'Ăn chiều & nghỉ', 'ROUTINE'],
    ['evening', '18:15', '20:30', 'Sửa kỹ mọi lỗi tính toán trong 3 đề thử', 'KTMT', { isMistakeReview: true }],
    ['evening', '20:30', '21:30', 'Tóm tắt công thức ra 2 mặt giấy A4', 'KTMT', { isMistakeReview: true }],
    ['evening', '21:30', '22:00', 'Đi ngủ sớm', 'ROUTINE'],
  ]),

  buildDay('2027-01-19', 'T3, 19/01', 5, 'KTMT (Về đích)', [
    ['morning', '06:00', '07:00', 'Ăn sáng', 'ROUTINE'],
    ['morning', '07:00', '08:30', 'Gọi NY', 'LOVER'],
    ['morning', '08:30', '11:00', 'Đọc tờ tóm tắt 2 mặt A4 & làm lại 3 bài tiêu biểu', 'KTMT'],
    ['afternoon', '11:00', '12:15', 'Nghỉ ngơi, ăn trưa nhẹ & lên trường', 'ROUTINE'],
    ['afternoon', '13:00', '15:00', 'THI KIẾN TRÚC & TỔ CHỨC MT (Phòng 402DN)', 'EXAM', { relatedExam: 'KTMT', isExam: true }],
    ['evening', '19:00', '21:45', 'Chính thức xong 5 môn! Học tiếng Anh nhẹ nhàng rồi chuẩn bị nghỉ Tết', 'ENGLISH', { isClass: true }],
  ]),
];

export const ALL_BLOCKS: TaskBlock[] = SCHEDULE_DAYS.flatMap((d) => d.blocks);
