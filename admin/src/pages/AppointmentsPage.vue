<script setup lang="ts">
import { ref, computed } from "vue";
import {
  Plus,
  Search,
  Pencil,
  Eye,
  XCircle,
  CheckCircle2,
  CalendarDays,
  List,
} from "lucide-vue-next";
import { appointments, doctors, treatments } from "@/data/mock";
import { useToastStore } from "@/stores/toast";
import StatusBadge from "@/components/ui/StatusBadge.vue";
import FilterTabs from "@/components/ui/FilterTabs.vue";
import Pagination from "@/components/ui/Pagination.vue";
import AppModal from "@/components/ui/AppModal.vue";
import type { Appointment, AppointmentStatus } from "@/types";

const toast = useToastStore();
const search = ref("");
const statusFilter = ref("all");
const view = ref<"list" | "calendar">("list");
const page = ref(1);
const PER_PAGE = 6;

const calMonth = ref(11); // December index
const calYear = ref(2026);

const STATUS_TABS = [
  { label: "همه", value: "all" },
  { label: "در انتظار", value: "pending" },
  { label: "تأیید شده", value: "confirmed" },
  { label: "انجام شده", value: "completed" },
  { label: "لغو شده", value: "cancelled" },
];

const filtered = computed(() =>
  appointments.filter((a) => {
    const okStatus = statusFilter.value === "all" || a.status === statusFilter.value;
    const q = search.value.trim();
    const okSearch = !q || a.patientName.includes(q) || a.treatment.includes(q) || a.doctorName.includes(q);
    return okStatus && okSearch;
  })
);

const totalPages = computed(() => Math.ceil(filtered.value.length / PER_PAGE) || 1);
const paged = computed(() =>
  filtered.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE)
);

// Calendar grid
const firstWeekday = computed(() => new Date(calYear.value, calMonth.value, 1).getDay());
const daysInMonth = computed(() => new Date(calYear.value, calMonth.value + 1, 0).getDate());
const calendarCells = computed(() => {
  const cells: (number | null)[] = Array(firstWeekday.value).fill(null);
  for (let d = 1; d <= daysInMonth.value; d++) cells.push(d);
  return cells;
});
function apptsOn(day: number) {
  const ds = `${calYear.value}-${String(calMonth.value + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return appointments.filter((a) => a.date === ds);
}

// Modal state
const modalOpen = ref(false);
const detail = ref<Appointment | null>(null);
const form = ref({
  patientName: "",
  phone: "",
  doctorId: doctors[0]?.id ?? 1,
  treatment: treatments[0]?.name ?? "",
  date: "2026-12-20",
  time: "۱۰:۰۰",
  status: "pending" as AppointmentStatus,
  notes: "",
});
const editingId = ref<number | null>(null);

function openCreate() {
  editingId.value = null;
  form.value = { ...form.value, patientName: "", phone: "", notes: "" };
  modalOpen.value = true;
}
function openEdit(a: Appointment) {
  editingId.value = a.id;
  form.value = {
    patientName: a.patientName,
    phone: a.phone,
    doctorId: a.doctorId,
    treatment: a.treatment,
    date: a.date,
    time: a.time,
    status: a.status,
    notes: a.notes ?? "",
  };
  modalOpen.value = true;
}
function save() {
  if (!form.value.patientName.trim() || !form.value.phone.trim()) {
    toast.show("نام و شماره تماس الزامی است", "error");
    return;
  }
  toast.show(editingId.value ? "نوبت ویرایش شد" : "نوبت جدید ثبت شد (نمایشی)");
  modalOpen.value = false;
}
function setStatus(a: Appointment, s: AppointmentStatus, msg: string) {
  a.status = s;
  toast.show(msg);
}
function confirmStatus(a: Appointment) {
  setStatus(a, "confirmed", "نوبت تأیید شد");
}
function cancelStatus(a: Appointment) {
  setStatus(a, "cancelled", "نوبت لغو شد");
}
</script>

<template>
  <div class="space-y-6">
    <!-- Toolbar -->
    <div class="flex flex-col gap-4 lg:flex-row lg:items-center">
      <FilterTabs v-model="statusFilter" :items="STATUS_TABS" />
      <div class="flex flex-1 items-center gap-3 lg:justify-end">
        <div class="relative flex-1 lg:max-w-xs">
          <Search class="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/35" />
          <input v-model="search" placeholder="جستجوی بیمار یا درمان…" class="input pr-10" />
        </div>
        <div class="flex rounded-xl border border-charcoal/10 bg-white p-1">
          <button
            @click="view = 'list'"
            class="grid h-8 w-10 place-items-center rounded-lg transition-all"
            :class="view === 'list' ? 'bg-burgundy-700 text-white' : 'text-charcoal/50'"
            aria-label="نمای فهرست"
          >
            <List class="h-4 w-4" />
          </button>
          <button
            @click="view = 'calendar'"
            class="grid h-8 w-10 place-items-center rounded-lg transition-all"
            :class="view === 'calendar' ? 'bg-burgundy-700 text-white' : 'text-charcoal/50'"
            aria-label="نمای تقویم"
          >
            <CalendarDays class="h-4 w-4" />
          </button>
        </div>
        <button @click="openCreate" class="btn-primary shrink-0">
          <Plus class="h-4 w-4" />
          نوبت جدید
        </button>
      </div>
    </div>

    <!-- List view -->
    <div v-if="view === 'list'" class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full min-w-[900px]">
          <thead class="border-b border-charcoal/5 bg-ivory/60">
            <tr>
              <th class="th">بیمار</th>
              <th class="th">درمان</th>
              <th class="th">پزشک</th>
              <th class="th">تاریخ</th>
              <th class="th">ساعت</th>
              <th class="th">وضعیت</th>
              <th class="th">عملیات</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-charcoal/5">
            <tr v-for="a in paged" :key="a.id" class="transition-colors hover:bg-ivory/50">
              <td class="td">
                <p class="font-semibold text-charcoal">{{ a.patientName }}</p>
                <p class="mt-0.5 text-xs text-charcoal/50">{{ a.phone }}</p>
              </td>
              <td class="td">{{ a.treatment }}</td>
              <td class="td">{{ a.doctorName }}</td>
              <td class="td" dir="ltr">{{ a.date }}</td>
              <td class="td">{{ a.time }}</td>
              <td class="td"><StatusBadge :status="a.status" /></td>
              <td class="td">
                <div class="flex items-center gap-1.5">
                  <button @click="detail = a" class="grid h-8 w-8 place-items-center rounded-lg text-charcoal/50 transition-colors hover:bg-sky-50 hover:text-sky-600" aria-label="مشاهده">
                    <Eye class="h-4 w-4" />
                  </button>
                  <button @click="openEdit(a)" class="grid h-8 w-8 place-items-center rounded-lg text-charcoal/50 transition-colors hover:bg-amber-50 hover:text-amber-600" aria-label="ویرایش">
                    <Pencil class="h-4 w-4" />
                  </button>
                  <button v-if="a.status === 'pending'" @click="confirmStatus(a)" class="grid h-8 w-8 place-items-center rounded-lg text-charcoal/50 transition-colors hover:bg-emerald-50 hover:text-emerald-600" aria-label="تأیید">
                    <CheckCircle2 class="h-4 w-4" />
                  </button>
                  <button v-if="a.status !== 'cancelled' && a.status !== 'completed'" @click="cancelStatus(a)" class="grid h-8 w-8 place-items-center rounded-lg text-charcoal/50 transition-colors hover:bg-red-50 hover:text-red-500" aria-label="لغو">
                    <XCircle class="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="!paged.length">
              <td colspan="7" class="td py-12 text-center text-charcoal/40">نوبتی یافت نشد</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Pagination v-model:page="page" :total-pages="totalPages" />
    </div>

    <!-- Calendar view -->
    <div v-else class="card p-6">
      <div class="mb-6 flex items-center justify-between">
        <button @click="calMonth--" class="btn-ghost px-3 py-1.5">ماه قبل</button>
        <h2 class="font-bold text-charcoal">ماه {{ calMonth + 1 }} — سال {{ calYear }}</h2>
        <button @click="calMonth++" class="btn-ghost px-3 py-1.5">ماه بعد</button>
      </div>
      <div class="grid grid-cols-7 gap-2 text-center">
        <span v-for="d in ['یک', 'دو', 'سه', 'چهار', 'پنج', 'جمعه', 'شنبه']" :key="d" class="pb-2 text-xs font-semibold text-charcoal/40">
          {{ d }}
        </span>
        <div
          v-for="(cell, i) in calendarCells"
          :key="i"
          class="min-h-[84px] rounded-xl border p-1.5 text-right transition-colors"
          :class="cell ? 'border-charcoal/5 bg-ivory/50' : 'border-transparent'"
        >
          <template v-if="cell">
            <span class="text-xs font-semibold text-charcoal/60">{{ cell.toLocaleString("fa-IR") }}</span>
            <div class="mt-1 space-y-1">
              <div
                v-for="a in apptsOn(cell).slice(0, 2)"
                :key="a.id"
                class="cursor-pointer truncate rounded-md px-1.5 py-1 text-[10px] font-medium text-white"
                :class="a.status === 'cancelled' ? 'bg-red-400' : a.status === 'pending' ? 'bg-amber-500' : 'bg-burgundy-700'"
                @click="detail = a"
              >
                {{ a.patientName }}
              </div>
              <span v-if="apptsOn(cell).length > 2" class="block text-[10px] text-charcoal/40">
                +{{ (apptsOn(cell).length - 2).toLocaleString("fa-IR") }} بیشتر
              </span>
            </div>
          </template>
        </div>
      </div>
    </div>

    <!-- Detail modal -->
    <AppModal :open="!!detail" title="جزئیات نوبت" @close="detail = null">
      <div v-if="detail" class="space-y-4">
        <div class="flex items-center justify-between rounded-2xl bg-ivory p-4">
          <div>
            <p class="font-bold text-charcoal">{{ detail.patientName }}</p>
            <p class="mt-1 text-xs text-charcoal/55">{{ detail.phone }}</p>
          </div>
          <StatusBadge :status="detail.status" />
        </div>
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div class="rounded-xl border border-charcoal/5 p-4">
            <p class="text-xs text-charcoal/50">درمان</p>
            <p class="mt-1 font-semibold text-charcoal">{{ detail.treatment }}</p>
          </div>
          <div class="rounded-xl border border-charcoal/5 p-4">
            <p class="text-xs text-charcoal/50">پزشک</p>
            <p class="mt-1 font-semibold text-charcoal">{{ detail.doctorName }}</p>
          </div>
          <div class="rounded-xl border border-charcoal/5 p-4">
            <p class="text-xs text-charcoal/50">تاریخ</p>
            <p class="mt-1 font-semibold text-charcoal" dir="ltr">{{ detail.date }}</p>
          </div>
          <div class="rounded-xl border border-charcoal/5 p-4">
            <p class="text-xs text-charcoal/50">ساعت</p>
            <p class="mt-1 font-semibold text-charcoal">{{ detail.time }}</p>
          </div>
        </div>
        <div v-if="detail.notes" class="rounded-xl bg-champagne-100/60 p-4 text-sm leading-7 text-charcoal/70">
          {{ detail.notes }}
        </div>
        <div class="flex gap-3 pt-2">
          <button v-if="detail.status === 'pending'" @click="confirmStatus(detail); detail = null" class="btn-primary flex-1">تأیید نوبت</button>
          <button v-if="detail.status !== 'cancelled'" @click="cancelStatus(detail); detail = null" class="btn-ghost flex-1 text-red-500">لغو نوبت</button>
        </div>
      </div>
    </AppModal>

    <!-- Create/Edit modal -->
    <AppModal :open="modalOpen" :title="editingId ? 'ویرایش نوبت' : 'ثبت نوبت جدید'" wide @close="modalOpen = false">
      <form @submit.prevent="save" class="grid gap-5 sm:grid-cols-2">
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">نام بیمار *</label>
          <input v-model="form.patientName" class="input" placeholder="مثلاً: مریم احمدی" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">شماره تماس *</label>
          <input v-model="form.phone" class="input" dir="ltr" placeholder="0790 123 456" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">پزشک</label>
          <select v-model.number="form.doctorId" class="input">
            <option v-for="d in doctors" :key="d.id" :value="d.id">{{ d.name }}</option>
          </select>
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">درمان</label>
          <select v-model="form.treatment" class="input">
            <option v-for="t in treatments" :key="t.id" :value="t.name">{{ t.name }}</option>
          </select>
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">تاریخ</label>
          <input v-model="form.date" type="date" class="input" dir="ltr" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">ساعت</label>
          <input v-model="form.time" class="input" />
        </div>
        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">یادداشت</label>
          <textarea v-model="form.notes" rows="3" class="input resize-none"></textarea>
        </div>
        <div class="flex gap-3 sm:col-span-2">
          <button type="submit" class="btn-primary flex-1">ذخیره</button>
          <button type="button" @click="modalOpen = false" class="btn-ghost flex-1">انصراف</button>
        </div>
      </form>
    </AppModal>
  </div>
</template>
