import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarCheck, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { TREATMENTS } from "../data";

type Status = "idle" | "loading" | "success" | "error";

const inputCls =
  "w-full rounded-xl border border-charcoal/10 bg-white px-4 py-3.5 text-sm text-charcoal placeholder:text-charcoal/35 outline-none transition-all focus:border-burgundy-600 focus:ring-4 focus:ring-burgundy-700/10";

export default function Booking() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/appointments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            full_name: data.get("full_name"),
            phone: data.get("phone"),
            email: data.get("email"),
            treatment: data.get("treatment"),
            preferred_date: data.get("preferred_date"),
            message: data.get("message") || null,
          }),
        }
      );
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMsg("ارسال درخواست با مشکل مواجه شد. لطفاً دوباره تلاش کنید.");
    }
  };

  return (
    <section id="booking" className="py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid overflow-hidden rounded-[2.5rem] shadow-2xl shadow-burgundy-900/15 lg:grid-cols-5">
          <div className="relative hidden lg:block lg:col-span-2">
            <img
              src="https://images.pexels.com/photos/7108324/pexels-photo-7108324.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="فضای کلینیک"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy-900/85 via-burgundy-900/40 to-burgundy-800/30" />
            <div className="absolute bottom-10 right-8 left-8 text-white">
              <h3 className="text-2xl font-extrabold leading-relaxed">
                اولین قدم به سوی زیبایی،
                <br />
                یک مشاوره است.
              </h3>
              <p className="mt-3 text-sm leading-7 text-champagne-100/85">
                فرم را پر کنید؛ کارشناسان ما حداکثر ظرف ۲۴ ساعت با شما تماس
                می‌گیرند.
              </p>
            </div>
          </div>

          <div className="bg-white p-8 lg:col-span-3 lg:p-14">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="mb-3 text-sm font-semibold tracking-widest text-gold-600">
                رزرو نوبت
              </p>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-charcoal">
                درخواست مشاوره خود را ثبت کنید
              </h2>

              {status === "success" ? (
                <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl bg-green-50 p-10 text-center">
                  <CheckCircle2 className="h-14 w-14 text-green-600" />
                  <h3 className="text-xl font-bold text-charcoal">
                    درخواست شما ثبت شد
                  </h3>
                  <p className="text-sm leading-7 text-charcoal/60">
                    به زودی با شما تماس می‌گیریم. از اعتماد شما سپاسگزاریم.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-2 rounded-full bg-burgundy-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burgundy-800"
                  >
                    ثبت درخواست جدید
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-1">
                    <label htmlFor="name" className="mb-2 block text-xs font-semibold text-charcoal/70">
                      نام و نام خانوادگی *
                    </label>
                    <input id="name" name="full_name" required placeholder="مثلاً: سارا احمدی" className={inputCls} />
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="phone" className="mb-2 block text-xs font-semibold text-charcoal/70">
                      شماره تماس *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      dir="ltr"
                      placeholder="0912 345 6789"
                      pattern="[0-9+\s-]{8,}"
                      className={`${inputCls} text-left`}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="email" className="mb-2 block text-xs font-semibold text-charcoal/70">
                      ایمیل *
                    </label>
                    <input id="email" name="email" type="email" required dir="ltr" placeholder="you@example.com" className={`${inputCls} text-left`} />
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="treatment" className="mb-2 block text-xs font-semibold text-charcoal/70">
                      انتخاب خدمت *
                    </label>
                    <select id="treatment" name="treatment" required defaultValue="" className={inputCls}>
                      <option value="" disabled>
                        انتخاب کنید…
                      </option>
                      {TREATMENTS.map((t) => (
                        <option key={t.title} value={t.title}>
                          {t.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="date" className="mb-2 block text-xs font-semibold text-charcoal/70">
                      تاریخ پیشنهادی *
                    </label>
                    <input id="date" name="preferred_date" type="date" required className={inputCls} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-2 block text-xs font-semibold text-charcoal/70">
                      توضیحات تکمیلی
                    </label>
                    <textarea id="message" name="message" rows={4} placeholder="اگر نکته‌ای درباره شرایط خود دارید، بنویسید…" className={`${inputCls} resize-none`} />
                  </div>

                  {status === "error" && (
                    <div className="sm:col-span-2 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                      <AlertCircle className="h-5 w-5 shrink-0" />
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-burgundy-700 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-burgundy-800 hover:shadow-xl hover:shadow-burgundy-700/25 disabled:opacity-60"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        در حال ارسال…
                      </>
                    ) : (
                      <>
                        <CalendarCheck className="h-5 w-5" />
                        ثبت درخواست نوبت
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
