import { motion } from "framer-motion";
import { GraduationCap, ArrowLeft } from "lucide-react";
import { DOCTORS } from "../data";

export default function Doctors() {
  return (
    <section id="doctors" className="py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-3 text-sm font-semibold tracking-widest text-gold-600"
          >
            تیم پزشکی
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-charcoal"
          >
            متخصصان ما
          </motion.h2>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {DOCTORS.map((d, i) => (
            <motion.article
              key={d.name}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-[1.75rem]">
                <img
                  src={d.image}
                  alt={d.name}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-900/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <a
                    href="#booking"
                    className="flex items-center justify-center gap-2 rounded-full bg-white/95 py-3 text-sm font-semibold text-burgundy-700 backdrop-blur transition-colors hover:bg-white"
                  >
                    درخواست ویزیت
                    <ArrowLeft className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <div className="pt-5 text-center">
                <h3 className="font-bold text-charcoal">{d.name}</h3>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-gold-600">
                  <GraduationCap className="h-4 w-4" />
                  {d.specialty}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
