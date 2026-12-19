import type {
  Appointment,
  Patient,
  Doctor,
  Treatment,
  Session,
  GalleryItem,
  Payment,
  StaffMember,
  TestimonialItem,
  Activity,
  MonthlyPoint,
} from "@/types";

export const MONTHS_FA = ["حمل", "ثور", "جوزا", "سرطان", "اسد", "سنبله", "میزان", " عقرب"];

export const appointments: Appointment[] = [
  { id: 101, patientId: 1, patientName: "مریم احمدی", phone: "۰۷۹۰ ۱۲۳ ۴۵۶", doctorId: 1, doctorName: "دکتر سارا محمدی", treatment: "جوانسازی صورت", date: "2026-12-19", time: "۱۰:۰۰", status: "confirmed", notes: "مصاحبه اولیه انجام شد", createdAt: "2026-12-14" },
  { id: 102, patientId: 2, patientName: "فاطمه یوسفی", phone: "۰۷۴۴ ۵۵۵ ۲۲۱", doctorId: 2, doctorName: "دکتر امیر رضایی", treatment: "درمان پوست با لیزر", date: "2026-12-19", time: "۱۱:۳۰", status: "pending", createdAt: "2026-12-16" },
  { id: 103, patientId: 3, patientName: "زهرا نوری", phone: "۰۷۸۸ ۹۴۴ ۱۰۲", doctorId: 3, doctorName: "دکتر نیلوفر کریمی", treatment: "بوتاکس و فیلر", date: "2026-12-20", time: "۰۹:۰۰", status: "confirmed", createdAt: "2026-12-15" },
  { id: 104, patientId: 4, patientName: "نرگس سلطانی", phone: "۰۷۳۰ ۲۴۴ ۸۸۰", doctorId: 1, doctorName: "دکتر سارا محمدی", treatment: "مشاوره جراحی", date: "2026-12-21", time: "۱۳:۰۰", status: "pending", createdAt: "2026-12-17" },
  { id: 105, patientId: 5, patientName: "سمیرا حیدری", phone: "۰۷۹۹ ۳۳۵ ۷۴۲", doctorId: 4, doctorName: "دکتر کاوه حسینی", treatment: "جراحی رینوپلاستی", date: "2026-12-22", time: "۱۵:۰۰", status: "confirmed", createdAt: "2026-12-12" },
  { id: 106, patientId: 6, patientName: "لیلا رحیمی", phone: "۰۷۶۲ ۸۱۱ ۰۴۵", doctorId: 2, doctorName: "دکتر امیر رضایی", treatment: "آبرسانی پوست", date: "2026-12-19", time: "۱۴:۰۰", status: "completed", createdAt: "2026-12-10" },
  { id: 107, patientId: 7, patientName: "شکریه جان", phone: "۰۷۸۰ ۶۶۲ ۳۱۹", doctorId: 3, doctorName: "دکتر نیلوفر کریمی", treatment: "درمان آنتی‌ایجینگ", date: "2026-12-23", time: "۱۰:۳۰", status: "cancelled", createdAt: "2026-12-11" },
  { id: 108, patientId: 8, patientName: "فرشته کمالی", phone: "۰۷۵۵ ۲۰۷ ۹۸۶", doctorId: 1, doctorName: "دکتر سارا محمدی", treatment: "فرم‌دهی بدن", date: "2026-12-24", time: "۱۱:۰۰", status: "pending", createdAt: "2026-12-18" },
  { id: 109, patientId: 9, patientName: "هلاله صافی", phone: "۰۷۴۵ ۹۹۱ ۵۳۴", doctorId: 4, doctorName: "دکتر کاوه حسینی", treatment: "مشاوره بینی", date: "2026-12-19", time: "۱۶:۰۰", status: "confirmed", createdAt: "2026-12-13" },
  { id: 110, patientId: 10, patientName: "منیر احمدزای", phone: "۰۷۷۰ ۱۴۸ ۲۶۳", doctorId: 2, doctorName: "دکتر امیر رضایی", treatment: "کاشت مو", date: "2026-12-25", time: "۰۹:۳۰", status: "confirmed", createdAt: "2026-12-17" },
];

export const patients: Patient[] = [
  {
    id: 1, name: "مریم احمدی", gender: "female", age: 34, phone: "۰۷۹۰ ۱۲۳ ۴۵۶", email: "maryam.ahmadi@example.com", city: "کابل", address: "کارته نو، حصه دوم", joinedAt: "2025-03-12", bloodType: "O+", allergies: "ندارد",
    notes: [{ id: 1, date: "2026-11-02", author: "دکتر سارا محمدی", text: "پوست حساس؛ از محصولات ملایم استفاده شود." }],
    treatments: [{ id: 1, name: "جوانسازی صورت", doctor: "دکتر سارا محمدی", date: "2026-10-05", sessionsDone: 3, sessionsTotal: 5, status: "در حال درمان" }],
    payments: [{ id: 1, date: "2026-10-05", amount: 12000, method: "کارت", status: "partial", description: "پرداخت قسط اول" }],
  },
  {
    id: 2, name: "فاطمه یوسفی", gender: "female", age: 28, phone: "۰۷۴۴ ۵۵۵ ۲۲۱", email: "fatima.yousufi@example.com", city: "کابل", address: "شهرنو، پشت بانک ملی", joinedAt: "2025-06-20", bloodType: "A+", allergies: "پنی‌سیلین",
    notes: [],
    treatments: [{ id: 2, name: "درمان پوست با لیزر", doctor: "دکتر امیر رضایی", date: "2026-11-14", sessionsDone: 1, sessionsTotal: 4, status: "در حال درمان" }],
    payments: [{ id: 2, date: "2026-11-14", amount: 8000, method: "نقدی", status: "paid", description: "پرداخت کامل جلسه اول" }],
  },
  {
    id: 3, name: "زهرا نوری", gender: "female", age: 41, phone: "۰۷۸۸ ۹۴۴ ۱۰۲", email: "zahra.noori@example.com", city: "هرات", address: "پل پشتباشی", joinedAt: "2024-12-01", bloodType: "B+", allergies: "ندارد",
    notes: [{ id: 3, date: "2026-12-01", author: "دکتر نیلوفر کریمی", text: "علاقه‌مند به برنامه آنتی‌ایجینگ سالانه." }],
    treatments: [{ id: 3, name: "بوتاکس و فیلر", doctor: "دکتر نیلوفر کریمی", date: "2026-12-01", sessionsDone: 1, sessionsTotal: 1, status: "تکمیل شده" }],
    payments: [{ id: 3, date: "2026-12-01", amount: 25000, method: "حواله بانکی", status: "paid", description: "بوتاکس + فیلر لب" }],
  },
  {
    id: 4, name: "نرگس سلطانی", gender: "female", age: 25, phone: "۰۷۳۰ ۲۴۴ ۸۸۰", email: "nargess.sultani@example.com", city: "کابل", address: "پغمن، سرک اصلی", joinedAt: "2026-01-15", bloodType: "AB+", allergies: "لاتکس",
    notes: [],
    treatments: [],
    payments: [],
  },
  {
    id: 5, name: "سمیرا حیدری", gender: "female", age: 31, phone: "۰۷۹۹ ۳۳۵ ۷۴۲", email: "samira.haidari@example.com", city: "مزار شریف", address: "ناحیه هفتم", joinedAt: "2026-02-08", bloodType: "O-", allergies: "ندارد",
    notes: [],
    treatments: [{ id: 4, name: "جراحی رینوپلاستی", doctor: "دکتر کاوه حسینی", date: "2026-12-22", sessionsDone: 0, sessionsTotal: 3, status: "در حال درمان" }],
    payments: [{ id: 4, date: "2026-12-10", amount: 45000, method: "حواله بانکی", status: "unpaid", description: "پیش‌پرداخت جراحی" }],
  },
  {
    id: 6, name: "لیلا رحیمی", gender: "female", age: 37, phone: "۰۷۶۲ ۸۱۱ ۰۴۵", email: "layla.rahimi@example.com", city: "کابل", address: "وردک، جاده سابق", joinedAt: "2025-09-30", bloodType: "A-", allergies: "آسپرین",
    notes: [],
    treatments: [{ id: 5, name: "آبرسانی پوست", doctor: "دکتر امیر رضایی", date: "2026-12-19", sessionsDone: 2, sessionsTotal: 4, status: "در حال درمان" }],
    payments: [{ id: 5, date: "2026-12-19", amount: 6000, method: "کارت", status: "paid", description: "جلسه سوم آبرسانی" }],
  },
  {
    id: 7, name: "شکریه جان", gender: "female", age: 45, phone: "۰۷۸۰ ۶۶۲ ۳۱۹", email: "shukria.jan@example.com", city: "کابل", address: "چهل‌ستون", joinedAt: "2024-05-22", bloodType: "B-", allergies: "ندارد",
    notes: [],
    treatments: [],
    payments: [],
  },
  {
    id: 8, name: "فرشته کمالی", gender: "female", age: 29, phone: "۰۷۵۵ ۲۰۷ ۹۸۶", email: "fereshta.kamali@example.com", city: "جلال‌آباد", address: "سرک رحمان بابا", joinedAt: "2026-06-11", bloodType: "O+", allergies: "ندارد",
    notes: [],
    treatments: [],
    payments: [],
  },
  {
    id: 9, name: "هاله صافی", gender: "female", age: 33, phone: "۰۷۴۵ ۹۹۱ ۵۳۴", email: "hala.safi@example.com", city: "کابل", address: "خیرخانه، ۱۲ متری", joinedAt: "2026-04-03", bloodType: "A+", allergies: "همیشه فصلی",
    notes: [],
    treatments: [],
    payments: [],
  },
  {
    id: 10, name: "منیر احمدزای", gender: "male", age: 38, phone: "۰۷۷۰ ۱۴۸ ۲۶۳", email: "munir.ahmadzai@example.com", city: "کابل", address: "درة نور، پشت مکتب", joinedAt: "2026-03-19", bloodType: "AB-", allergies: "ندارد",
    notes: [],
    treatments: [{ id: 6, name: "کاشت مو", doctor: "دکتر امیر رضایی", date: "2026-12-25", sessionsDone: 0, sessionsTotal: 1, status: "در حال درمان" }],
    payments: [{ id: 6, date: "2026-12-17", amount: 60000, method: "حواله بانکی", status: "partial", description: "۵۰٪ مبلغ کاشت مو" }],
  },
];

export const doctors: Doctor[] = [
  {
    id: 1, name: "دکتر سارا محمدی", specialty: "جراحی پلاستیک و ترمیمی", image: "https://images.pexels.com/photos/32115905/pexels-photo-32115905.jpeg?auto=compress&cs=tinysrgb&w=300", phone: "۰۷۹۰ ۰۰۱ ۲۲۳", email: "s.mohammadi@royalbeaute.ir", experienceYears: 14, isActive: true,
    schedule: [
      { day: "شنبه", from: "۰۹:۰۰", to: "۱۵:۰۰", active: true },
      { day: "یکشنبه", from: "۰۹:۰۰", to: "۱۵:۰۰", active: true },
      { day: "دوشنبه", from: "—", to: "—", active: false },
      { day: "سه‌شنبه", from: "۱۱:۰۰", to: "۱۷:۰۰", active: true },
      { day: "چهارشنبه", from: "۰۹:۰۰", to: "۱۳:۰۰", active: true },
      { day: "پنجشنبه", from: "—", to: "—", active: false },
    ],
  },
  {
    id: 2, name: "دکتر امیر رضایی", specialty: "پوست، مو و لیزر", image: "https://images.pexels.com/photos/28755708/pexels-photo-28755708.jpeg?auto=compress&cs=tinysrgb&w=300", phone: "۰۷۹۰ ۰۰۴ ۵۵۶", email: "a.rezaei@royalbeaute.ir", experienceYears: 11, isActive: true,
    schedule: [
      { day: "شنبه", from: "۱۰:۰۰", to: "۱۸:۰۰", active: true },
      { day: "یکشنبه", from: "—", to: "—", active: false },
      { day: "دوشنبه", from: "۱۰:۰۰", to: "۱۸:۰۰", active: true },
      { day: "سه‌شنبه", from: "۱۰:۰۰", to: "۱۸:۰۰", active: true },
      { day: "چهارشنبه", from: "—", to: "—", active: false },
      { day: "پنجشنبه", from: "۱۰:۰۰", to: "۱۴:۰۰", active: true },
    ],
  },
  {
    id: 3, name: "دکتر نیلوفر کریمی", specialty: "طب زیبایی و آنتی‌ایجینگ", image: "https://images.pexels.com/photos/16552437/pexels-photo-16552437.jpeg?auto=compress&cs=tinysrgb&w=300", phone: "۰۷۹۰ ۰۰۷ ۸۸۹", email: "n.karimi@royalbeaute.ir", experienceYears: 9, isActive: true,
    schedule: [
      { day: "شنبه", from: "۰۹:۰۰", to: "۱۴:۰۰", active: true },
      { day: "یکشنبه", from: "۰۹:۰۰", to: "۱۴:۰۰", active: true },
      { day: "دوشنبه", from: "۰۹:۰۰", to: "۱۴:۰۰", active: true },
      { day: "سه‌شنبه", from: "—", to: "—", active: false },
      { day: "چهارشنبه", from: "۱۳:۰۰", to: "۱۹:۰۰", active: true },
      { day: "پنجشنبه", from: "—", to: "—", active: false },
    ],
  },
  {
    id: 4, name: "دکتر کاوه حسینی", specialty: "جراحی بینی و صورت", image: "https://images.pexels.com/photos/5531446/pexels-photo-5531446.jpeg?auto=compress&cs=tinysrgb&w=300", phone: "۰۷۹۰ ۰۰۹ ۱۱۲", email: "k.hosseini@royalbeaute.ir", experienceYears: 17, isActive: false,
    schedule: [
      { day: "شنبه", from: "—", to: "—", active: false },
      { day: "یکشنبه", from: "۱۳:۰۰", to: "۱۹:۰۰", active: true },
      { day: "دوشنبه", from: "—", to: "—", active: false },
      { day: "سه‌شنبه", from: "۱۳:۰۰", to: "۱۹:۰۰", active: true },
      { day: "چهارشنبه", from: "—", to: "—", active: false },
      { day: "پنجشنبه", from: "—", to: "—", active: false },
    ],
  },
];

export const treatments: Treatment[] = [
  { id: 1, name: "جوانسازی صورت", category: "صورت", price: 18000, durationMinutes: 60, description: "پروتکل ترکیبی جوانسازی با آخرین تکنولوژی روز.", image: "https://images.pexels.com/photos/33170458/pexels-photo-33170458.jpeg?auto=compress&cs=tinysrgb&w=400", isActive: true },
  { id: 2, name: "بوتاکس و فیلر", category: "تزریق", price: 25000, durationMinutes: 45, description: "تزریق‌های دقیق برای اصلاح فرم و حفظ حالت طبیعی.", image: "https://images.pexels.com/photos/37240358/pexels-photo-37240358.jpeg?auto=compress&cs=tinysrgb&w=400", isActive: true },
  { id: 3, name: "درمان پوست با لیزر", category: "لیزر", price: 9000, durationMinutes: 40, description: "رفع لک، منافذ باز و جوش با لیزر نسل جدید.", image: "https://images.pexels.com/photos/4586726/pexels-photo-4586726.jpeg?auto=compress&cs=tinysrgb&w=400", isActive: true },
  { id: 4, name: "جراحی رینوپلاستی", category: "جراحی", price: 95000, durationMinutes: 180, description: "طراحی بینی متناسب با چهره با تکنیک‌های جدید.", image: "https://images.pexels.com/photos/33271832/pexels-photo-33271832.jpeg?auto=compress&cs=tinysrgb&w=400", isActive: true },
  { id: 5, name: "کاشت مو", category: "مو", price: 120000, durationMinutes: 300, description: "کاشت مو به روش FIT با طراحی خط رویش طبیعی.", image: "https://images.pexels.com/photos/11972533/pexels-photo-11972533.jpeg?auto=compress&cs=tinysrgb&w=400", isActive: true },
  { id: 6, name: "فرم‌دهی بدن", category: "بدن", price: 55000, durationMinutes: 120, description: "لیپوماتیک و پروتکل‌های غیرتهاجمی فرم‌دهی.", image: "https://images.pexels.com/photos/3764552/pexels-photo-3764552.jpeg?auto=compress&cs=tinysrgb&w=400", isActive: true },
  { id: 7, name: "آبرسانی و شادابی پوست", category: "پوست", price: 6000, durationMinutes: 50, description: "پروتکل آبرسانی و کلاژن‌سازی برای انواع پوست.", image: "https://images.pexels.com/photos/3212179/pexels-photo-3212179.jpeg?auto=compress&cs=tinysrgb&w=400", isActive: true },
  { id: 8, name: "درمان آنتی‌ایجینگ", category: "آنتی‌ایجینگ", price: 30000, durationMinutes: 75, description: "برنامه جامع آنتی‌ایجینگ با ترکیب درمان‌ها.", image: "https://images.pexels.com/photos/24503934/pexels-photo-24503934.jpeg?auto=compress&cs=tinysrgb&w=400", isActive: false },
];

export const sessions: Session[] = [
  { id: 1, patientId: 1, patientName: "مریم احمدی", doctorId: 1, doctorName: "دکتر سارا محمدی", treatment: "جوانسازی صورت", sessionNumber: 3, sessionsTotal: 5, date: "2026-12-18", notes: "پوست واکنش خوبی نشان داده؛ جلسه بعدی ماسک کلاژن.", progress: 60, followUpDate: "2027-01-02" },
  { id: 2, patientId: 2, patientName: "فاطمه یوسفی", doctorId: 2, doctorName: "دکتر امیر رضایی", treatment: "درمان پوست با لیزر", sessionNumber: 1, sessionsTotal: 4, date: "2026-11-14", notes: "تنظیمات لیزر روی توان پایین تنظیم شد.", progress: 25, followUpDate: "2026-12-29" },
  { id: 3, patientId: 6, patientName: "لیلا رحیمی", doctorId: 2, doctorName: "دکتر امیر رضایی", treatment: "آبرسانی پوست", sessionNumber: 2, sessionsTotal: 4, date: "2026-12-19", notes: "هیدرودرم تزریق شد؛ بدون عوارض.", progress: 50, followUpDate: "2027-01-05" },
  { id: 4, patientId: 5, patientName: "سمیرا حیدری", doctorId: 4, doctorName: "دکتر کاوه حسینی", treatment: "جراحی رینوپلاستی", sessionNumber: 1, sessionsTotal: 3, date: "2026-12-22", notes: "جراحی اصلی برنامه‌ریزی شده.", progress: 10, followUpDate: "2027-01-10" },
];

export const gallery: GalleryItem[] = [
  { id: 1, title: "نتیجه جوانسازی صورت", category: "صورت", beforeImage: "https://images.pexels.com/photos/37229304/pexels-photo-37229304.jpeg?auto=compress&cs=tinysrgb&w=500", afterImage: "https://images.pexels.com/photos/33170458/pexels-photo-33170458.jpeg?auto=compress&cs=tinysrgb&w=500", published: true, createdAt: "2026-10-11" },
  { id: 2, title: "نتیجه لیزر پوست", category: "لیزر", beforeImage: "https://images.pexels.com/photos/12932911/pexels-photo-12932911.jpeg?auto=compress&cs=tinysrgb&w=500", afterImage: "https://images.pexels.com/photos/24503934/pexels-photo-24503934.jpeg?auto=compress&cs=tinysrgb&w=500", published: true, createdAt: "2026-11-02" },
  { id: 3, title: "نتیجه مراقبت پوست", category: "پوست", beforeImage: "https://images.pexels.com/photos/37240359/pexels-photo-37240359.jpeg?auto=compress&cs=tinysrgb&w=500", afterImage: "https://images.pexels.com/photos/21629327/pexels-photo-21629327.jpeg?auto=compress&cs=tinysrgb&w=500", published: false, createdAt: "2026-11-20" },
];

export const payments: Payment[] = [
  { id: 1, invoiceNo: "INV-1405-001", patientId: 1, patientName: "مریم احمدی", treatment: "جوانسازی صورت", totalAmount: 18000, paidAmount: 12000, method: "کارت", status: "partial", date: "2026-12-05" },
  { id: 2, invoiceNo: "INV-1405-002", patientId: 3, patientName: "زهرا نوری", treatment: "بوتاکس و فیلر", totalAmount: 25000, paidAmount: 25000, method: "حواله بانکی", status: "paid", date: "2026-12-01" },
  { id: 3, invoiceNo: "INV-1405-003", patientId: 2, patientName: "فاطمه یوسفی", treatment: "درمان پوست با لیزر", totalAmount: 36000, paidAmount: 8000, method: "نقدی", status: "partial", date: "2026-11-14" },
  { id: 4, invoiceNo: "INV-1405-004", patientId: 5, patientName: "سمیرا حیدری", treatment: "جراحی رینوپلاستی", totalAmount: 95000, paidAmount: 0, method: "حواله بانکی", status: "unpaid", date: "2026-12-10" },
  { id: 5, invoiceNo: "INV-1405-005", patientId: 6, patientName: "لیلا رحیمی", treatment: "آبرسانی پوست", totalAmount: 24000, paidAmount: 18000, method: "کارت", status: "partial", date: "2026-12-19" },
  { id: 6, invoiceNo: "INV-1405-006", patientId: 10, patientName: "منیر احمدزای", treatment: "کاشت مو", totalAmount: 120000, paidAmount: 60000, method: "حواله بانکی", status: "partial", date: "2026-12-17" },
];

export const staff: StaffMember[] = [
  { id: 1, name: "فرشته محبت", role: "مدیر کل", phone: "۰۷۹۰ ۱۰۰ ۰۰۱", email: "farishta@royalbeaute.ir", permissions: ["همه دسترسی‌ها"], isActive: true },
  { id: 2, name: "بشیر نادری", role: "حسابدار", phone: "۰۷۹۰ ۱۰۰ ۰۰۲", email: "bashir@royalbeaute.ir", permissions: ["مدیریت پرداخت‌ها", "مشاهده گزارش‌ها"], isActive: true },
  { id: 3, name: "نرگس کاظمی", role: "منشی پذیرش", phone: "۰۷۹۰ ۱۰۰ ۰۰۳", email: "nargess@royalbeaute.ir", permissions: ["مدیریت نوبت‌ها", "مشاهده بیماران"], isActive: true },
  { id: 4, name: "عاصم جلالی", role: "پرستار ارشد", phone: "۰۷۹۰ ۱۰۰ ۰۰۴", email: "asim@royalbeaute.ir", permissions: ["مشاهده بیماران", "مدیریت جلسات"], isActive: false },
];

export const testimonials: TestimonialItem[] = [
  { id: 1, name: "مهسا احمدی", treatment: "جوانسازی صورت", text: "از لحظه ورود تا آخرین جلسه پیگیری، همه‌چیز حرفه‌ای بود.", rating: 5, published: true },
  { id: 2, name: "نیما شریفی", treatment: "کاشت مو", text: "خط رویش مو خیلی طبیعی طراحی شد و نتیجه ماندگار است.", rating: 5, published: true },
  { id: 3, name: "الهام کاظمی", treatment: "بوتاکس و فیلر", text: "حالت طبیعی چهره‌ام کاملاً حفظ شد. تجربه‌ای لوکس و امن.", rating: 4, published: true },
  { id: 4, name: "سینا مرادی", treatment: "درمان پوست با لیزر", text: "لک‌های پوستم بعد از سه جلسه لیزر کمرنگ شد.", rating: 5, published: false },
];

export const activities: Activity[] = [
  { id: 1, type: "appointment", title: "نوبت جدید ثبت شد", detail: "مریم احمدی — جوانسازی صورت با دکتر سارا محمدی", time: "۱۰ دقیقه پیش" },
  { id: 2, type: "payment", title: "پرداخت دریافت شد", detail: "۶٬۰۰۰ افغانی از لیلا رحیمی (کارت)", time: "۲۵ دقیقه پیش" },
  { id: 3, type: "session", title: "جلسه درمان تکمیل شد", detail: "جلسه سوم جوانسازی — فاطمه یوسفی", time: "۱ ساعت پیش" },
  { id: 4, type: "patient", title: "بیمار جدید اضافه شد", detail: "منیر احمدزای — معرفی توسط دکتر رضایی", time: "دیروز" },
  { id: 5, type: "appointment", title: "نوبت لغو شد", detail: "شکریه جان — درمان آنتی‌ایجینگ", time: "دیروز" },
];

export const appointmentTrend: MonthlyPoint[] = [
  { label: "حمل", value: 120 },
  { label: "ثور", value: 145 },
  { label: "جوزا", value: 132 },
  { label: "سرطان", value: 168 },
  { label: "اسد", value: 190 },
  { label: "سنبله", value: 210 },
  { label: "میزان", value: 245 },
  { label: "عقرب", value: 268 },
];

export const revenueTrend: MonthlyPoint[] = [
  { label: "حمل", value: 850 },
  { label: "ثور", value: 1020 },
  { label: "جوزا", value: 980 },
  { label: "سرطان", value: 1240 },
  { label: "اسد", value: 1410 },
  { label: "سنبله", value: 1520 },
  { label: "میزان", value: 1810 },
  { label: "عقرب", value: 2050 },
];

export const patientGrowth: MonthlyPoint[] = [
  { label: "حمل", value: 45 },
  { label: "ثور", value: 58 },
  { label: "جوزا", value: 66 },
  { label: "سرطان", value: 81 },
  { label: "اسد", value: 95 },
  { label: "سنبله", value: 112 },
  { label: "میزان", value: 138 },
  { label: "عقرب", value: 160 },
];
