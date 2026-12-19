import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
} from "lucide-react";

const INFO = [
  {
    icon: MapPin,
    title: "آدرس",
    lines: ["تهیه، خیابان ولیعصر، بالاتر از پارک ساعی", "برج رویال، طبقات ۱۲ تا ۱۵"],
  },
  {
    icon: Phone,
    title: "تلفن",
    lines: ["۰۲۱ - ۸۸۷۷ ۶۶۵۵", "۰۲۱ - ۸۸۷۷ ۶۶۵۶"],
  },
  {
    icon: Mail,
    title: "ایمیل",
    lines: ["info@royalbeauté.ir", "booking@royalbeaute.ir"],
  },
  {
    icon: Clock,
    title: "ساعات کاری",
    lines: ["شنبه تا چهارشنبه: ۹ صبح تا ۹ شب", "پنجشنبه: ۹ صبح تا ۲ ظهر"],
  },
];

const SOCIALS = [
  { icon: Instagram, label: "اینستاگرام" },
  { icon: Facebook, label: "فیسبوک" },
  { icon: Twitter, label: "توییتر" },
  { icon: Youtube, label: "یوتیوب" },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-3 text-sm font-semibold tracking-widest text-gold-600"
          >
            تماس با ما
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-charcoal"
          >
            در دسترس شما هستیم
          </motion.h2>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="grid gap-6 sm:grid-cols-2">
            {INFO.map((info, i) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="rounded-3xl bg-ivory p-7 transition-shadow hover:shadow-lg hover:shadow-burgundy-900/5"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-burgundy-50 text-burgundy-700">
                  <info.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-bold text-charcoal">{info.title}</h3>
                {info.lines.map((line) => (
                  <p key={line} className="mt-1.5 text-sm leading-7 text-charcoal/60" dir="auto">
                    {line}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col"
          >
            <div className="relative flex-1 overflow-hidden rounded-[2rem] bg-champagne-100 min-h-[320px]">
              <div className="absolute inset-0 grid place-items-center text-center px-8">
                <div>
                  <MapPin className="mx-auto h-12 w-12 text-burgundy-700/50" />
                  <p className="mt-4 font-bold text-charcoal">نقشه موقعیت ما</p>
                  <p className="mt-2 text-sm text-charcoal/55">
                    تهران، خیابان ولیعصر، برج رویال
                  </p>
                  <span className="mt-5 inline-block rounded-full border border-burgundy-700/20 px-5 py-2 text-xs font-semibold text-burgundy-700">
                    نمای نقشه به‌زودی فعال می‌شود
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-center gap-4">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href="#contact"
                  aria-label={s.label}
                  className="grid h-12 w-12 place-items-center rounded-full border border-charcoal/10 text-charcoal/60 transition-all hover:-translate-y-1 hover:bg-burgundy-700 hover:text-white hover:border-burgundy-700"
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
