import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronRight, ChevronLeft, Star } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    const t = setInterval(() => {
      setDir(1);
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => clearInterval(t);
  }, []);

  const go = (d: number) => {
    setDir(d);
    setIndex((i) => (i + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const item = TESTIMONIALS[index];

  return (
    <section className="relative overflow-hidden py-28 lg:py-36 bg-champagne-100/60">
      <div className="absolute top-10 right-10 h-64 w-64 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="mx-auto max-w-4xl px-5 lg:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-3 text-sm font-semibold tracking-widest text-gold-600"
        >
          تجربه بیماران
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl lg:text-5xl font-extrabold text-charcoal"
        >
          روایت‌هایی از رضایت
        </motion.h2>

        <div className="relative mt-14 min-h-[260px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={index}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="rounded-[2rem] bg-white/80 p-10 shadow-xl shadow-burgundy-900/5 backdrop-blur"
            >
              <Quote className="mx-auto h-10 w-10 text-gold-500" />
              <blockquote className="mt-6 text-lg leading-9 text-charcoal/80">
                «{item.text}»
              </blockquote>
              <figcaption className="mt-8">
                <div className="flex justify-center gap-1 text-gold-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 font-bold text-charcoal">{item.name}</p>
                <p className="mt-1 text-xs text-gold-600">{item.treatment}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            onClick={() => go(-1)}
            aria-label="قبلی"
            className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/10 bg-white text-charcoal transition-all hover:bg-burgundy-700 hover:text-white hover:border-burgundy-700"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDir(i > index ? 1 : -1);
                  setIndex(i);
                }}
                aria-label={`نظر ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-8 bg-burgundy-700"
                    : "w-2 bg-charcoal/20 hover:bg-charcoal/40"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            aria-label="بعدی"
            className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/10 bg-white text-charcoal transition-all hover:bg-burgundy-700 hover:text-white hover:border-burgundy-700"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
