<script setup lang="ts">
import { ref } from "vue";
import { Save, Building2, Palette, Clock, Wallet, Bell } from "lucide-vue-next";
import { useToastStore } from "@/stores/toast";

const toast = useToastStore();

const hospital = ref({
  name: "بیمارستان زیبایی رویال بیوتی",
  latinName: "Royal Beaute",
  phone: "۰۲۱ - ۸۸۷۷ ۶۶۵۵",
  email: "info@royalbeaute.ir",
  address: "کابل، سرک اصلی، برج رویال، طبقات ۱۲ تا ۱۵",
});

const branding = ref({
  logoUrl: "",
  primaryColor: "#681C35",
  accentColor: "#B89B68",
});

const hours = ref([
  { day: "شنبه تا چهارشنبه", from: "۰۹:۰۰", to: "۲۱:۰۰", active: true },
  { day: "پنجشنبه", from: "۰۹:۰۰", to: "۱۴:۰۰", active: true },
  { day: "جمعه", from: "—", to: "—", active: false },
]);

const settings = ref({
  currency: "AFN",
  notifySms: true,
  notifyEmail: true,
  notifyAppointment: true,
  notifyPayment: false,
});

function save(section: string) {
  toast.show(`${section} ذخیره شد (نمایشی)`);
}
</script>

<template>
  <div class="grid max-w-4xl gap-6">
    <!-- Hospital details -->
    <div class="card p-7">
      <div class="mb-6 flex items-center gap-3">
        <span class="grid h-11 w-11 place-items-center rounded-xl bg-burgundy-50 text-burgundy-700">
          <Building2 class="h-5 w-5" />
        </span>
        <h2 class="font-bold text-charcoal">اطلاعات بیمارستان</h2>
      </div>
      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">نام بیمارستان</label>
          <input v-model="hospital.name" class="input" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">نام لاتین</label>
          <input v-model="hospital.latinName" class="input" dir="ltr" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">تلفن</label>
          <input v-model="hospital.phone" class="input" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">ایمیل</label>
          <input v-model="hospital.email" class="input" dir="ltr" />
        </div>
        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">آدرس</label>
          <input v-model="hospital.address" class="input" />
        </div>
      </div>
      <button @click="save('اطلاعات بیمارستان')" class="btn-primary mt-6">
        <Save class="h-4 w-4" />
        ذخیره
      </button>
    </div>

    <!-- Branding -->
    <div class="card p-7">
      <div class="mb-6 flex items-center gap-3">
        <span class="grid h-11 w-11 place-items-center rounded-xl bg-champagne-100 text-gold-600">
          <Palette class="h-5 w-5" />
        </span>
        <h2 class="font-bold text-charcoal">لوگو و برندینگ</h2>
      </div>
      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">آدرس لوگو</label>
          <input v-model="branding.logoUrl" class="input" dir="ltr" placeholder="https://…" />
        </div>
        <div class="flex items-end gap-4">
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">رنگ اصلی</label>
            <input v-model="branding.primaryColor" type="color" class="h-11 w-20 cursor-pointer rounded-xl border border-charcoal/10" dir="ltr" />
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">رنگ تاکیدی</label>
            <input v-model="branding.accentColor" type="color" class="h-11 w-20 cursor-pointer rounded-xl border border-charcoal/10" dir="ltr" />
          </div>
        </div>
      </div>
      <button @click="save('برندینگ')" class="btn-primary mt-6">
        <Save class="h-4 w-4" />
        ذخیره
      </button>
    </div>

    <!-- Working hours -->
    <div class="card p-7">
      <div class="mb-6 flex items-center gap-3">
        <span class="grid h-11 w-11 place-items-center rounded-xl bg-sky-50 text-sky-600">
          <Clock class="h-5 w-5" />
        </span>
        <h2 class="font-bold text-charcoal">ساعات کاری</h2>
      </div>
      <div class="space-y-3">
        <div v-for="h in hours" :key="h.day" class="flex flex-wrap items-center gap-4 rounded-xl border border-charcoal/5 p-4">
          <span class="w-40 text-sm font-semibold text-charcoal">{{ h.day }}</span>
          <input v-model="h.from" class="input w-24 text-center" :disabled="!h.active" />
          <span class="text-charcoal/40">—</span>
          <input v-model="h.to" class="input w-24 text-center" :disabled="!h.active" />
          <button
            @click="h.active = !h.active"
            class="mr-auto rounded-full px-4 py-1.5 text-xs font-semibold transition-all"
            :class="h.active ? 'bg-emerald-50 text-emerald-600' : 'bg-charcoal/5 text-charcoal/40'"
          >
            {{ h.active ? "باز" : "تعطیل" }}
          </button>
        </div>
      </div>
      <button @click="save('ساعات کاری')" class="btn-primary mt-6">
        <Save class="h-4 w-4" />
        ذخیره
      </button>
    </div>

    <!-- Currency + notifications -->
    <div class="grid gap-6 lg:grid-cols-2">
      <div class="card p-7">
        <div class="mb-6 flex items-center gap-3">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-amber-50 text-amber-600">
            <Wallet class="h-5 w-5" />
          </span>
          <h2 class="font-bold text-charcoal">واحد پول</h2>
        </div>
        <select v-model="settings.currency" class="input" dir="ltr">
          <option value="AFN">AFN — افغانی</option>
          <option value="USD">USD — دالر</option>
          <option value="EUR">EUR — یورو</option>
        </select>
        <button @click="save('واحد پول')" class="btn-primary mt-6">
          <Save class="h-4 w-4" />
          ذخیره
        </button>
      </div>

      <div class="card p-7">
        <div class="mb-6 flex items-center gap-3">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-burgundy-50 text-burgundy-700">
            <Bell class="h-5 w-5" />
          </span>
          <h2 class="font-bold text-charcoal">اعلان‌ها</h2>
        </div>
        <div class="space-y-4">
          <label v-for="(label, key) in {
            notifySms: 'پیامک به بیماران',
            notifyEmail: 'ایمیل تأیید نوبت',
            notifyAppointment: 'اطلاع نوبت جدید به پزشک',
            notifyPayment: 'اطلاع دریافت پرداخت',
          }" :key="key" class="flex cursor-pointer items-center justify-between rounded-xl border border-charcoal/5 p-4 transition-colors hover:bg-ivory/60">
            <span class="text-sm font-medium text-charcoal">{{ label }}</span>
            <button
              @click.prevent="(settings as any)[key] = !(settings as any)[key]"
              class="relative h-6 w-11 rounded-full transition-colors"
              :class="(settings as any)[key] ? 'bg-burgundy-700' : 'bg-charcoal/15'"
              :aria-label="label"
            >
              <span
                class="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all"
                :class="(settings as any)[key] ? 'right-0.5' : 'right-[1.375rem]'"
              />
            </button>
          </label>
        </div>
      </div>
    </div>
  </div>
</template>
