<script setup lang="ts">
import { ref, computed } from "vue";
import { TrendingUp, CalendarDays, Wallet, Star } from "lucide-vue-next";
import BarChart from "@/components/ui/BarChart.vue";
import LineChart from "@/components/ui/LineChart.vue";
import FilterTabs from "@/components/ui/FilterTabs.vue";
import {
  appointmentTrend,
  revenueTrend,
  patientGrowth,
  treatments,
  doctors,
  appointments,
} from "@/data/mock";

const dateRange = ref("ytd");

const RANGES = [
  { label: "سال جاری", value: "ytd" },
  { label: "۶ ماه اخیر", value: "6m" },
  { label: "۳ ماه اخیر", value: "3m" },
];

const slice = <T,>(arr: T[], _n?: number) =>
  dateRange.value === "ytd" ? arr : dateRange.value === "6m" ? arr.slice(-6) : arr.slice(-3);

const apptData = computed(() => slice(appointmentTrend, 6));
const revData = computed(() => slice(revenueTrend, 6));
const growthData = computed(() => slice(patientGrowth, 6));

const popular = computed(() =>
  [...treatments].sort((a, b) => b.price - a.price).slice(0, 4)
);

const doctorPerf = computed(() =>
  doctors.map((d) => ({
    ...d,
    count: appointments.filter((a) => a.doctorId === d.id).length,
  })).sort((a, b) => b.count - a.count)
);
</script>

<template>
  <div class="space-y-6">
    <FilterTabs v-model="dateRange" :items="RANGES" />

    <!-- KPI row -->
    <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <div class="card flex items-center gap-4 p-6">
        <span class="grid h-12 w-12 place-items-center rounded-2xl bg-burgundy-50 text-burgundy-700"><CalendarDays class="h-6 w-6" /></span>
        <div>
          <p class="text-xs text-charcoal/50">نوبت‌ها (دوره)</p>
          <p class="mt-1 text-xl font-extrabold text-charcoal" dir="ltr">
            {{ apptData.reduce((s, d) => s + d.value, 0).toLocaleString("fa-IR") }}
          </p>
        </div>
      </div>
      <div class="card flex items-center gap-4 p-6">
        <span class="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-600"><Wallet class="h-6 w-6" /></span>
        <div>
          <p class="text-xs text-charcoal/50">درآمد (هزار افغانی)</p>
          <p class="mt-1 text-xl font-extrabold text-charcoal" dir="ltr">
            {{ revData.reduce((s, d) => s + d.value, 0).toLocaleString("fa-IR") }}
          </p>
        </div>
      </div>
      <div class="card flex items-center gap-4 p-6">
        <span class="grid h-12 w-12 place-items-center rounded-2xl bg-sky-50 text-sky-600"><TrendingUp class="h-6 w-6" /></span>
        <div>
          <p class="text-xs text-charcoal/50">رشد بیماران</p>
          <p class="mt-1 text-xl font-extrabold text-charcoal" dir="ltr">
            {{ growthData.reduce((s, d) => s + d.value, 0).toLocaleString("fa-IR") }}
          </p>
        </div>
      </div>
      <div class="card flex items-center gap-4 p-6">
        <span class="grid h-12 w-12 place-items-center rounded-2xl bg-amber-50 text-amber-600"><Star class="h-6 w-6" /></span>
        <div>
          <p class="text-xs text-charcoal/50">میانگین رضایت</p>
          <p class="mt-1 text-xl font-extrabold text-charcoal">۴٫۸ / ۵</p>
        </div>
      </div>
    </div>

    <!-- Charts -->
    <div class="grid gap-6 lg:grid-cols-2">
      <div class="card p-6">
        <h2 class="mb-6 font-bold text-charcoal">آمار نوبت‌ها</h2>
        <BarChart :data="apptData" />
      </div>
      <div class="card p-6">
        <h2 class="mb-6 font-bold text-charcoal">روند درآمد (هزار افغانی)</h2>
        <LineChart :data="revData" />
      </div>
      <div class="card p-6">
        <h2 class="mb-6 font-bold text-charcoal">رشد بیماران</h2>
        <LineChart :data="growthData" />
      </div>
      <div class="card p-6">
        <h2 class="mb-6 font-bold text-charcoal">درمان‌های پرطرفدار (بر اساس درآمد)</h2>
        <div class="space-y-4">
          <div v-for="t in popular" :key="t.id">
            <div class="mb-1.5 flex items-center justify-between text-sm">
              <span class="font-semibold text-charcoal">{{ t.name }}</span>
              <span class="text-xs font-bold text-gold-600" dir="ltr">{{ t.price.toLocaleString("fa-IR") }} AFN</span>
            </div>
            <div class="h-2.5 overflow-hidden rounded-full bg-charcoal/5">
              <div class="h-full rounded-full bg-gradient-to-l from-burgundy-700 to-gold-500" :style="{ width: `${(t.price / popular[0].price) * 100}%` }" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Doctor performance -->
    <div class="card p-6">
      <h2 class="mb-6 font-bold text-charcoal">عملکرد پزشکان</h2>
      <div class="space-y-5">
        <div v-for="d in doctorPerf" :key="d.id" class="flex items-center gap-4">
          <img :src="d.image" :alt="d.name" class="h-11 w-11 rounded-xl object-cover object-top" />
          <div class="flex-1">
            <div class="flex items-center justify-between text-sm">
              <span class="font-semibold text-charcoal">{{ d.name }}</span>
              <span class="text-xs text-charcoal/50">{{ d.count.toLocaleString("fa-IR") }} نوبت</span>
            </div>
            <div class="mt-2 h-2 overflow-hidden rounded-full bg-charcoal/5">
              <div class="h-full rounded-full bg-burgundy-700" :style="{ width: `${(d.count / doctorPerf[0].count) * 100}%` }" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
