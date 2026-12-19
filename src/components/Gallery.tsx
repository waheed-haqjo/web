import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CompareItem {
  title: string;
  before: string;
  after: string;
}

const ITEMS: CompareItem[] = [
  {
    title: "جوانسازی صورت",
    before:
      "https://images.pexels.com/photos/37229304/pexels-photo-37229304.jpeg?auto=compress&cs=tinysrgb&w=900",
    after:
      "https://images.pexels.com/photos/33170458/pexels-photo-33170458.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    title: "لیزر پوست",
    before:
      "https://images.pexels.com/photos/12932911/pexels-photo-12932911.jpeg?auto=compress&cs=tinysrgb&w=900",
    after:
      "https://images.pexels.com/photos/24503934/pexels-photo-24503934.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    title: "مراقبت پوست",
    before:
      "https://images.pexels.com/photos/37240359/pexels-photo-37240359.jpeg?auto=compress&cs=tinysrgb&w=900",
    after:
      "https://images.pexels.com/photos/21629327/pexels-photo-21629327.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
];

function CompareSlider({ item }: { item: CompareItem }) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, pct)));
  }, []);

  return (
    <div className="group/compare">
      <div
        ref={containerRef}
        dir="ltr"
        className="relative aspect-[4/3] cursor-ew-resize select-none overflow-hidden rounded-3xl shadow-lg"
        onPointerDown={(e) => {
          dragging.current = true;
          update(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && update(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerLeave={() => (dragging.current = false)}
      >
        <img
          src={item.after}
          alt={`بعد از ${item.title}`}
          loading="lazy"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${pos}%` }}
        >
          <img
            src={item.before}
            alt={`قبل از ${item.title}`}
            loading="lazy"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ width: containerRef.current?.offsetWidth }}
          />
        </div>

        <div
          className="absolute inset-y-0 z-10 w-0.5 bg-white shadow"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 grid h-11 w-11 place-items-center rounded-full bg-white text-burgundy-700 shadow-xl">
            <ChevronLeft className="h-4 w-4" />
            <ChevronRight className="absolute h-4 w-4 -right-3.5" />
          </span>
        </div>

        <span className="absolute top-4 right-4 rounded-full bg-burgundy-900/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          قبل
        </span>
        <span className="absolute top-4 left-4 rounded-full bg-gold-500/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          بعد
        </span>
      </div>
      <h3 className="mt-4 text-center font-bold text-charcoal">{item.title}</h3>
    </div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="bg-white py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-3 text-sm font-semibold tracking-widest text-gold-600"
          >
            گالری نتایج
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-charcoal"
          >
            قبل و بعد از درمان
          </motion.h2>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <CompareSlider item={item} />
            </motion.div>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-charcoal/40">
          برای مقایسه، دستگیره وسط هر تصویر را بکشید. تصاویر برای نمایش است و
          نتایج فردی متفاوت است.
        </p>
      </div>
    </section>
  );
}
