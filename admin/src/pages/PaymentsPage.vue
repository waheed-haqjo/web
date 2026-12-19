<script setup lang="ts">
import { ref, computed } from "vue";
import { Search, Wallet, Receipt, AlertCircle, CheckCircle2 } from "lucide-vue-next";
import { payments } from "@/data/mock";
import { useToastStore } from "@/stores/toast";
import FilterTabs from "@/components/ui/FilterTabs.vue";
import Pagination from "@/components/ui/Pagination.vue";
import type { Payment, PaymentStatus } from "@/types";

const toast = useToastStore();
const search = ref("");
const statusFilter = ref("all");
const page = ref(1);
const PER_PAGE = 6;

const TABS = [
  { label: "همه", value: "all" },
  { label: "پرداخت شده", value: "paid" },
  { label: "پرداخت جزئی", value: "partial" },
  { label: "پرداخت نشده", value: "unpaid" },
];

const filtered = computed(() =>
  payments.filter((p) => {
    const okStatus = statusFilter.value === "all" || p.status === statusFilter.value;
    const q = search.value.trim();
    return okStatus && (!q || p.patientName.includes(q) || p.invoiceNo.toLowerCase().includes(q.toLowerCase()));
  })
);
const totalPages = computed(() => Math.ceil(filtered.value.length / PER_PAGE) || 1);
const paged = computed(() =>
  filtered.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE)
);

const totals = computed(() => ({
  total: payments.reduce((s, p) => s + p.totalAmount, 0),
  paid: payments.reduce((s, p) => s + p.paidAmount, 0),
  outstanding: payments.reduce((s, p) => s + (p.totalAmount - p.paidAmount), 0),
}));

const STATUS_MAP: Record<PaymentStatus, { label: string; cls: string }> = {
  paid: { label: "پرداخت شده", cls: "bg-emerald-50 text-emerald-600" },
  partial: { label: "پرداخت جزئی", cls: "bg-amber-50 text-amber-600" },
  unpaid: { label: "پرداخت نشده", cls: "bg-red-50 text-red-500" },
};

function settle(p: Payment) {
  p.paidAmount = p.totalAmount;
  p.status = "paid";
  toast.show("فاکتور تسویه شد");
}
</script>

<template>
  <div class="space-y-6">
    <!-- Summary cards -->
    <div class="grid gap-5 sm:grid-cols-3">
      <div class="card p-6">
        <span class="grid h-11 w-11 place-items-center rounded-xl bg-burgundy-50 text-burgundy-700"><Wallet class="h-5 w-5" /></span>
        <p class="mt-4 text-xs text-charcoal/50">مجموع فاکتورها</p>
        <p class="mt-1 text-xl font-extrabold text-charcoal" dir="ltr">{{ totals.total.toLocaleString("fa-IR") }} AFN</p>
      </div>
      <div class="card p-6">
        <span class="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><CheckCircle2 class="h-5 w-5" /></span>
        <p class="mt-4 text-xs text-charcoal/50">دریافت شده</p>
        <p class="mt-1 text-xl font-extrabold text-emerald-600" dir="ltr">{{ totals.paid.toLocaleString("fa-IR") }} AFN</p>
      </div>
      <div class="card p-6">
        <span class="grid h-11 w-11 place-items-center rounded-xl bg-red-50 text-red-500"><AlertCircle class="h-5 w-5" /></span>
        <p class="mt-4 text-xs text-charcoal/50">مانده حساب</p>
        <p class="mt-1 text-xl font-extrabold text-red-500" dir="ltr">{{ totals.outstanding.toLocaleString("fa-IR") }} AFN</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
      <FilterTabs v-model="statusFilter" :items="TABS" />
      <div class="relative sm:w-64 sm:mr-auto">
        <Search class="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/35" />
        <input v-model="search" placeholder="جستجوی بیمار یا شماره فاکتور…" class="input pr-10" />
      </div>
    </div>

    <!-- Table -->
    <div class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full min-w-[880px]">
          <thead class="border-b border-charcoal/5 bg-ivory/60">
            <tr>
              <th class="th">شماره فاکتور</th>
              <th class="th">بیمار</th>
              <th class="th">درمان</th>
              <th class="th">مبلغ کل</th>
              <th class="th">پرداخت شده</th>
              <th class="th">روش</th>
              <th class="th">وضعیت</th>
              <th class="th">عملیات</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-charcoal/5">
            <tr v-for="p in paged" :key="p.id" class="transition-colors hover:bg-ivory/50">
              <td class="td font-mono text-xs" dir="ltr">{{ p.invoiceNo }}</td>
              <td class="td font-semibold text-charcoal">{{ p.patientName }}</td>
              <td class="td">{{ p.treatment }}</td>
              <td class="td" dir="ltr">{{ p.totalAmount.toLocaleString("fa-IR") }}</td>
              <td class="td" dir="ltr">{{ p.paidAmount.toLocaleString("fa-IR") }}</td>
              <td class="td">{{ p.method }}</td>
              <td class="td">
                <span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold" :class="STATUS_MAP[p.status].cls">
                  {{ STATUS_MAP[p.status].label }}
                </span>
              </td>
              <td class="td">
                <button
                  v-if="p.status !== 'paid'"
                  @click="settle(p)"
                  class="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600 transition-colors hover:bg-emerald-100"
                >
                  <Receipt class="h-3.5 w-3.5" />
                  تسویه
                </button>
                <span v-else class="text-xs text-charcoal/35">—</span>
              </td>
            </tr>
            <tr v-if="!paged.length">
              <td colspan="8" class="td py-12 text-center text-charcoal/40">فاکتوری یافت نشد</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Pagination v-model:page="page" :total-pages="totalPages" />
    </div>
  </div>
</template>
