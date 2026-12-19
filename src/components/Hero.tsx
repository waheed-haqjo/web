import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, ArrowLeft } from "lucide-react";
import { useRef } from "react";
import HeroCanvas from "./HeroCanvas";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen overflow-hidden flex items-center"
    >
      <div className="absolute inset-0 bg-gradient-to-bl from-burgundy-800 via-burgundy-700 to-burgundy-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(216,191,160,0.22),transparent_55%)]" />
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="absolute inset-0 lg:left-1/2">
        <div className="h-full w-full">
          <HeroCanvas />
        </div>
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8 pt-32 pb-24"
      >
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-champagne-300/30 bg-white/10 px-4 py-1.5 text-xs tracking-wide text-champagne-200 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            پیشرو در زیبایی و آنتی‌ایجینگ
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.15] text-white"
          >
            زیبایی طبیعی
            <br />
            <span className="gold-text">شما آشکار می‌شود</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 text-lg leading-relaxed text-champagne-100/85"
          >
            پیشرفته‌ترین درمان‌های زیبایی، مراقبت استثنایی و نتایجی ماندگار —
            در محیطی لوکس و امن، توسط تیمی از بهترین متخصصان.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#booking"
              className="group inline-flex items-center gap-2 rounded-full bg-champagne-300 px-8 py-4 text-sm font-bold text-burgundy-800 transition-all hover:bg-champagne-200 hover:shadow-xl hover:shadow-black/20 hover:-translate-y-0.5"
            >
              رزرو مشاوره
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </a>
            <a
              href="#treatments"
              className="inline-flex items-center rounded-full border border-champagne-300/40 px-8 py-4 text-sm font-semibold text-champagne-100 transition-all hover:bg-white/10 hover:border-champagne-300/70"
            >
              مشاهده خدمات
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-champagne-200/70 hover:text-champagne-200 transition-colors"
        aria-label="اسکرول به پایین"
      >
        <ChevronDown className="h-7 w-7" />
      </motion.a>
    </section>
  );
}
