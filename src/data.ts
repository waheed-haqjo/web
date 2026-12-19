export interface Treatment {
  title: string;
  description: string;
  image: string;
}

export const TREATMENTS: Treatment[] = [
  {
    title: "جوانسازی صورت",
    description:
      "بازگرداندن شادابی و طراوت پوست با جدیدترین پروتکل‌های جوانسازی ترکیبی.",
    image:
      "https://images.pexels.com/photos/33170458/pexels-photo-33170458.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "بوتاکس و فیلر",
    description:
      "تزریق‌های دقیق و هنرمندانه برای اصلاح فرم و حفظ حالت طبیعی چهره.",
    image:
      "https://images.pexels.com/photos/37240358/pexels-photo-37240358.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "درمان پوست با لیزر",
    description:
      "رفع لک، منافذ باز و جوش با لیزرهای نسل جدید بدون دوره استراحت.",
    image:
      "https://images.pexels.com/photos/4586726/pexels-photo-4586726.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "جراحی رینوپلاستی",
    description:
      "طراحی بینی متناسب با چهره با تکنیک‌های حفظ خونرسانی و بهبود سریع.",
    image:
      "https://images.pexels.com/photos/33271832/pexels-photo-33271832.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "کاشت مو",
    description:
      "کاشت مو به روش FIT و FUT با طراحی خط رویش طبیعی و تراکم ماندگار.",
    image:
      "https://images.pexels.com/photos/11972533/pexels-photo-11972533.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "فرم‌دهی بدن",
    description:
      "لیپوماتیک و پروتکل‌های غیرتهاجمی فرم‌دهی متناسب با آناتومی شما.",
    image:
      "https://images.pexels.com/photos/3764552/pexels-photo-3764552.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "آبرسانی و شادابی پوست",
    description:
      "پروتکل‌های تخصصی آبرسانی، کلاژن‌سازی و درخشندگی برای انواع پوست.",
    image:
      "https://images.pexels.com/photos/3212179/pexels-photo-3212179.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "درمان‌های آنتی‌ایجینگ",
    description:
      "برنامه جامع آنتی‌ایجینگ با ترکیب درمان‌های پوست، تغذیه و هورمونی.",
    image:
      "https://images.pexels.com/photos/24503934/pexels-photo-24503934.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

export interface Doctor {
  name: string;
  specialty: string;
  image: string;
}

export const DOCTORS: Doctor[] = [
  {
    name: "دکتر سارا محمدی",
    specialty: "متخصص جراحی پلاستیک و ترمیمی",
    image:
      "https://images.pexels.com/photos/32115905/pexels-photo-32115905.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "دکتر امیر رضایی",
    specialty: "متخصص پوست و مو، فلوشیپ لیزر",
    image:
      "https://images.pexels.com/photos/28755708/pexels-photo-28755708.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "دکتر نیلوفر کریمی",
    specialty: "متخصص طب زیبایی و آنتی‌ایجینگ",
    image:
      "https://images.pexels.com/photos/16552437/pexels-photo-16552437.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "دکتر کاوه حسینی",
    specialty: "جراح بینی و صورت، فلوشیپ رینوپلاستی",
    image:
      "https://images.pexels.com/photos/5531446/pexels-photo-5531446.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

export interface Testimonial {
  name: string;
  treatment: string;
  text: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "مهسا احمدی",
    treatment: "جوانسازی صورت",
    text: "از لحظه‌ای که وارد کلینیک شدم تا آخرین جلسه پیگیری، همه‌چیز حرفه‌ای و آرام بود. نتیجه دقیقاً همان چیزی شد که با دکتر توافق کرده بودیم.",
  },
  {
    name: "نیما شریفی",
    treatment: "کاشت مو",
    text: "خط رویش مو خیلی طبیعی طراحی شد. تیم کلینیک عالی بود و همه مراحل را با حوصله توضیح دادند. بعد از یک سال نتیجه کاملاً ماندگار است.",
  },
  {
    name: "الهام کاظمی",
    treatment: "بوتاکس و فیلر",
    text: "بیشتر از همه ترسم از مصنوعی شدن بود، اما دکتر محمدی دقیقاً حالت طبیعی چهره‌ام را حفظ کرد. تجربه‌ای واقعاً لوکس و امن.",
  },
  {
    name: "سینا مرادی",
    treatment: "درمان پوست با لیزر",
    text: "لک‌های پوستم بعد از سه جلسه لیزر به‌طور قابل توجهی کمرنگ شد. امکانات کلینیک بی‌نظیر است و استریل بودن فضا واقعاً حس آرامش می‌دهد.",
  },
];

export interface Stat {
  value: number;
  label: string;
  suffix: string;
}

export const STATS: Stat[] = [
  { value: 18, label: "سال تجربه", suffix: "+" },
  { value: 25000, label: "درمان موفق", suffix: "+" },
  { value: 32, label: "متخصص مجرب", suffix: "" },
  { value: 23000, label: "مراجع راضی", suffix: "+" },
];
