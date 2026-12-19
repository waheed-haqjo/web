import { motion } from "framer-motion";
import { Award, Cpu, ClipboardList, ShieldCheck, Building2 } from "lucide-react";

const ITEMS = [
  {
    icon: Award,
    title: "متخصصان باتجربه",
    text: "تیمی از برترین جراحان و متخصصان زیبایی با سابقه بین‌المللی",
  },
  {
    icon: Cpu,
    title: "تکنولوژی پیشرفته",
    text: "به‌روزترین دستگاه‌های لیزر، لیزرک و تصویربرداری سه‌بعدی",
  },
  {
    icon: ClipboardList,
    title: "برنامه درمانی شخصی",
    text: "طراحی مسیر درمان متناسب با آناتومی، سبک زندگی و هدف شما",
  },
  {
    icon: ShieldCheck,
    title: "ایمنی و مراقبت",
    text: "پیگیری کامل پس از درمان و پشتیبانی ۲۴ ساعته تیم پرستاری",
  },
  {
    icon: Building2,
    title: "فضای مدرن و لوکس",
    text: "اتاق‌های عمل مجهز، اتاق‌های ریکاری اختصاصی و محیطی آرامش‌بخش",
  },
];

export default function WhyUs() {
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden bg-burgundy-800">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(216,191,160,0.12),transparent_50%)]" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-3 text-sm font-semibold tracking-widest text-champagne-300"
          >
            چرا رویال بیوتی؟
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-white"
          >
            انتخابی مطمئن برای زیبایی شما
          </motion.h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.12 }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur transition-all duration-500 hover:bg-white/10 hover:-translate-y-1.5"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-champagne-300/15 text-champagne-300 transition-all duration-500 group-hover:bg-champagne-300 group-hover:text-burgundy-800">
                <item.icon className="h-7 w-7" />
              </span>
              <h3 className="mt-6 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-champagne-100/70">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
