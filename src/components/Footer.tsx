import { Sparkles, ArrowUp } from "lucide-react";

const COLS = [
  {
    title: "خدمات",
    links: ["جوانسازی صورت", "بوتاکس و فیلر", "لیزر پوست", "کاشت مو"],
  },
  {
    title: "دسترسی سریع",
    links: ["درباره ما", "پزشکان", "گالری نتایج", "رزرو نوبت"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-burgundy-900 pt-20 pb-8 text-champagne-100/70">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-champagne-300 text-burgundy-800">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-lg font-bold text-white">رویال بیوتی</span>
                <span className="block text-[11px] tracking-[0.25em] text-gold-400">
                  ROYAL BEAUTE
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-7">
              مرکز تخصصی زیبایی و آنتی‌ایجینگ؛ جایی که علم، هنر و مراقبت به
              زیباترین شکل به هم می‌رسند.
            </p>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-bold tracking-wide text-champagne-300">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#home"
                      className="text-sm transition-colors hover:text-champagne-300"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-xs">
            © ۱۴۰۵ کلینیک رویال بیوتی. تمامی حقوق محفوظ است.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-champagne-100/60 transition-all hover:bg-champagne-300 hover:text-burgundy-800"
            aria-label="بازگشت به بالا"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
