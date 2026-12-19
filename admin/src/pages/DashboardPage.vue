<script setup lang="ts">
import { computed } from "vue";
import {
  Users,
  CalendarCheck,
  Clock,
  Wallet,
  ArrowUpRight,
  CalendarDays,
} from "lucide-vue-next";
import StatCard from "@/components/ui/StatCard.vue";
import BarChart from "@/components/ui/BarChart.vue";
import LineChart from "@/components/ui/LineChart.vue";
import StatusBadge from "@/components/ui/StatusBadge.vue";
import {
  appointments,
  patients,
  payments,
  appointmentTrend,
  revenueTrend,
  activities,
} from "@/data/mock";
import type { Activity } from "@/types";

const today = "2026-12-19";

const todayCount = computed(
  () => appointments.filter((a) => a.date === today).length
);
const pendingCount = computed(
  () => appointments.filter((a) => a.status === "pending").length
);
const monthlyRevenue = computed(() =>
  payments.reduce((s, p) => s + p.paidAmount, 0).toLocaleString("fa-IR")
);

const upcoming = computed(() =>
  appointments
    .filter((a) => a.date >= today && a.status !== "cancelled")
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5)
);

const ACT_ICON: Record<Activity["type"], string> = {
  appointment: "bg-burgundy-50 text-burgundy-700",
  payment: "bg-emerald-50 text-emerald-600",
  patient: "bg-sky-50 text-sky-600",
  session: "bg-amber-50 text-amber-600",
};
</script>

<template>
  <div class="space-y-8">
    <!-- Stat cards -->
    <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="کل بیماران" :value="patients.length.toLocaleString('fa-IR')" :icon="Users" change="+۱۲٪" :change-up="true" />
      <StatCard title="نوبت‌های امروز" :value="todayCount.toLocaleString('fa-IR')" :icon="CalendarCheck" accent="bg-sky-50 text-sky-600" />
      <StatCard title="در انتظار تأیید" :value="pendingCount.toLocaleString('fa-IR')" :icon="Clock" accent="bg-amber-50 text-amber-600" />
      <StatCard :title="`درآمد (${'افغانی'})`" :value="monthlyRevenue" :icon="Wallet" accent="bg-emerald-50 text-emerald-600" change="+۸٪" :change-up="true" />
    </div>

    <!-- Charts -->
    <div class="grid gap-6 lg:grid-cols-2">
      <div class="card p-6">
        <div class="mb-6 flex items-center justify-between">
          <h2 class="font-bold text-charcoal">نوبت‌های ماهانه</h2>
          <span class="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
            <ArrowUpRight class="h-4 w-4" />
            ۱۸٪ رشد
          </span>
        </div>
        <BarChart :data="appointmentTrend" />
      </div>
      <div class="card p-6">
        <div class="mb-6 flex items-center justify-between">
          <h2 class="font-bold text-charcoal">درآمد ماهانه (هزار افغانی)</h2>
        </div>
        <LineChart :data="revenueTrend" />
      </div>
    </div>

    <!-- Upcoming + Activity -->
    <div class="grid gap-6 lg:grid-cols-5">
      <div class="card lg:col-span-3">
        <div class="flex items-center gap-2 border-b border-charcoal/5 px-6 py-5">
          <CalendarDays class="h-5 w-5 text-burgundy-700" />
          <h2 class="font-bold text-charcoal">نوبت‌های پیش‌رو</h2>
        </div>
        <div class="divide-y divide-charcoal/5">
          <div v-for="a in upcoming" :key="a.id" class="flex items-center justify-between px-6 py-4 transition-colors hover:bg-ivory/60">
            <div>
              <p class="text-sm font-bold text-charcoal">{{ a.patientName }}</p>
              <p class="mt-1 text-xs text-charcoal/55">{{ a.treatment }} — {{ a.doctorName }}</p>
            </div>
            <div class="flex items-center gap-4">
              <div class="text-left">
                <p class="text-xs font-semibold text-charcoal" dir="ltr">{{ a.date }}</p>
                <p class="mt-0.5 text-[11px] text-charcoal/50">{{ a.time }}</p>
              </div>
              <StatusBadge :status="a.status" />
            </div>
          </div>
        </div>
      </div>

      <div class="card lg:col-span-2">
        <div class="border-b border-charcoal/5 px-6 py-5">
          <h2 class="font-bold text-charcoal">فعالیت‌های اخیر</h2>
        </div>
        <div class="space-y-5 p-6">
          <div v-for="act in activities" :key="act.id" class="flex items-start gap-3">
            <span class="mt-1 h-2.5 w-2.5 shrink-0 rounded-full ring-4" :class="ACT_ICON[act.type]" />
            <div>
              <p class="text-sm font-semibold text-charcoal">{{ act.title }}</p>
              <p class="mt-0.5 text-xs leading-6 text-charcoal/55">{{ act.detail }}</p>
              <p class="mt-0.5 text-[10px] text-charcoal/35">{{ act.time }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
