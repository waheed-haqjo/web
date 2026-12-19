import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { TREATMENTS } from "../data";

export default function Treatments() {
  return (
    <section id="treatments" className="py-28 lg:py-36 bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-3 text-sm font-semibold tracking-widest text-gold-600"
          >
            خدمات ما
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-charcoal"
          >
            درمان‌های تخصصی زیبایی
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 leading-8 text-charcoal/60"
          >
            هر درمان، پس از یک مشاوره کامل و بررسی دقیق شرایط شما، توسط متخصص
            مربوطه طراحی و اجرا می‌شود.
          </motion.p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TREATMENTS.map((t, i) => (
            <motion.article
              key={t.title}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.1 }}
              className="group overflow-hidden rounded-3xl bg-ivory shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-burgundy-900/10"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={t.image}
                  alt={t.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-900/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-charcoal">{t.title}</h3>
                <p className="mt-2 text-sm leading-7 text-charcoal/60">
                  {t.description}
                </p>
                <a
                  href="#booking"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 transition-colors hover:text-gold-600"
                >
                  بیشتر بدانید
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
