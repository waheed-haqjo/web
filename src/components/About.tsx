import { motion } from "framer-motion";
import { ShieldCheck, Microscope, HeartHandshake } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7 },
};

const POINTS = [
  {
    icon: Microscope,
    title: "تجهیزات پیشرفته",
    text: "به‌کارگیری جدیدترین تکنولوژی‌های روز دنیا در تشخیص و درمان",
  },
  {
    icon: ShieldCheck,
    title: "ایمنی بیمار",
    text: "استانداردهای سختگیرانه تعلیق عفونت و پروتکل‌های ایمنی بیمار",
  },
  {
    icon: HeartHandshake,
    title: "مراقبت اختصاصی",
    text: "برنامه درمانی شخصی‌سازی‌شده و پیگیری کامل تا نتیجه نهایی",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 lg:py-36 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div {...fadeUp} className="relative">
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-burgundy-900/15">
              <img
                src="https://images.pexels.com/photos/10521230/pexels-photo-10521230.jpeg?auto=compress&cs=tinysrgb&w=1000"
                alt="فضای داخلی کلینیک"
                loading="lazy"
                className="h-[520px] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-8 -left-4 lg:-left-8 hidden sm:block">
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="rounded-3xl bg-burgundy-700 px-8 py-6 text-center shadow-xl shadow-burgundy-900/30"
              >
                <span className="block text-4xl font-extrabold text-champagne-300">
                  ۱۸+
                </span>
                <span className="mt-1 block text-xs text-champagne-100/80">
                  سال تجربه درخشان
                </span>
              </motion.div>
            </div>
            <div className="absolute -top-6 -right-4 lg:-right-6 h-28 w-28 rounded-full bg-gold-500/15 blur-2xl" />
          </motion.div>

          <div>
            <motion.p
              {...fadeUp}
              className="mb-3 text-sm font-semibold tracking-widest text-gold-600"
            >
              درباره ما
            </motion.p>
            <motion.h2
              {...fadeUp}
              className="text-4xl lg:text-5xl font-extrabold leading-snug text-charcoal"
            >
              جایی که علم پزشکی و
              <span className="text-burgundy-700"> هنر زیبایی </span>
              به هم می‌رسند
            </motion.h2>
            <motion.p
              {...fadeUp}
              className="mt-6 text-base leading-8 text-charcoal/70"
            >
              بیمارستان رویال بیوتی با بیش از ۱۸ سال تجربه، با تکیه بر تیمی از
              متخصصان برجسته، تجهیزات مدرن و فضایی آرامش‌بخش، تجربه‌ای متفاوت
              از خدمات زیبایی و آنتی‌ایجینگ ارائه می‌دهد. باور ما ساده است:
              زیبایی واقعی، حفظ هویت و حالت طبیعی چهره شماست.
            </motion.p>

            <div className="mt-10 space-y-6">
              {POINTS.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="flex items-start gap-4"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-burgundy-50 text-burgundy-700">
                    <p.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-bold text-charcoal">{p.title}</h3>
                    <p className="mt-1 text-sm leading-7 text-charcoal/60">
                      {p.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
