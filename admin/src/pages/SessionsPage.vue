<script setup lang="ts">
import { ref, computed } from "vue";
import { Plus, Pencil, CalendarClock, TrendingUp } from "lucide-vue-next";
import { sessions, patients, doctors, treatments } from "@/data/mock";
import { useToastStore } from "@/stores/toast";
import FilterTabs from "@/components/ui/FilterTabs.vue";
import Pagination from "@/components/ui/Pagination.vue";
import AppModal from "@/components/ui/AppModal.vue";
import type { Session } from "@/types";

const toast = useToastStore();
const statusFilter = ref("all");
const page = ref(1);
const PER_PAGE = 6;

const editOpen = ref(false);
const editing = ref<Session | null>(null);
const form = ref({
  patientId: patients[0]?.id ?? 1,
  doctorId: doctors[0]?.id ?? 1,
  treatment: treatments[0]?.name ?? "",
  sessionNumber: 1,
  sessionsTotal: 4,
  date: "2026-12-20",
  notes: "",
  progress: 25,
  followUpDate: "2027-01-05",
});

const TABS = [
  { label: "همه", value: "all" },
  { label: "در حال درمان", value: "active" },
  { label: "نزدیک به تکمیل", value: "almost" },
];

const filtered = computed(() =>
  sessions.filter((s) => {
    if (statusFilter.value === "active") return s.progress < 75;
    if (statusFilter.value === "almost") return s.progress >= 75;
    return true;
  })
);
const totalPages = computed(() => Math.ceil(filtered.value.length / PER_PAGE) || 1);
const paged = computed(() =>
  filtered.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE)
);

function openEdit(s: Session) {
  editing.value = s;
  form.value = {
    patientId: s.patientId,
    doctorId: s.doctorId,
    treatment: s.treatment,
    sessionNumber: s.sessionNumber,
    sessionsTotal: s.sessionsTotal,
    date: s.date,
    notes: s.notes,
    progress: s.progress,
    followUpDate: s.followUpDate,
  };
  editOpen.value = true;
}
function save() {
  if (!form.value.notes.trim()) {
    toast.show("یادداشت جلسه الزامی است", "error");
    return;
  }
  if (editing.value) {
    Object.assign(editing.value, {
      ...form.value,
      patientName: patients.find((p) => p.id === form.value.patientId)?.name ?? "",
      doctorName: doctors.find((d) => d.id === form.value.doctorId)?.name ?? "",
    });
    toast.show("جلسه به‌روزرسانی شد");
  } else {
    toast.show("جلسه جدید ثبت شد (نمایشی)");
  }
  editOpen.value = false;
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
      <FilterTabs v-model="statusFilter" :items="TABS" />
      <button @click="editing = null; editOpen = true" class="btn-primary sm:mr-auto">
        <Plus class="h-4 w-4" />
        جلسه جدید
      </button>
    </div>

    <div class="grid gap-5 lg:grid-cols-2">
      <div v-for="s in paged" :key="s.id" class="card p-6 transition-all duration-300 hover:shadow-lg hover:shadow-burgundy-900/10">
        <div class="flex items-start justify-between">
          <div>
            <h3 class="font-bold text-charcoal">{{ s.patientName }}</h3>
            <p class="mt-1 text-xs text-charcoal/55">{{ s.treatment }} — {{ s.doctorName }}</p>
          </div>
          <span class="rounded-full bg-burgundy-50 px-3 py-1 text-[10px] font-bold text-burgundy-700">
            جلسه {{ s.sessionNumber.toLocaleString("fa-IR") }} از {{ s.sessionsTotal.toLocaleString("fa-IR") }}
          </span>
        </div>

        <div class="mt-5">
          <div class="flex items-center justify-between text-xs">
            <span class="text-charcoal/50">پیشرفت درمان</span>
            <span class="font-bold text-gold-600">{{ s.progress.toLocaleString("fa-IR") }}٪</span>
          </div>
          <div class="mt-2 h-2.5 overflow-hidden rounded-full bg-charcoal/5">
            <div class="h-full rounded-full bg-gradient-to-l from-burgundy-700 to-gold-500 transition-all duration-700" :style="{ width: `${s.progress}%` }" />
          </div>
        </div>

        <div class="mt-5 grid grid-cols-2 gap-3 text-xs">
          <div class="flex items-center gap-2 rounded-xl bg-ivory p-3">
            <CalendarClock class="h-4 w-4 text-burgundy-700" />
            <span>تاریخ: <span dir="ltr">{{ s.date }}</span></span>
          </div>
          <div class="flex items-center gap-2 rounded-xl bg-ivory p-3">
            <TrendingUp class="h-4 w-4 text-emerald-600" />
            <span>پیگیری: <span dir="ltr">{{ s.followUpDate }}</span></span>
          </div>
        </div>

        <p class="mt-4 rounded-xl bg-champagne-100/50 p-3.5 text-xs leading-6 text-charcoal/70">
          {{ s.notes }}
        </p>

        <button @click="openEdit(s)" class="btn-ghost mt-4 w-full text-xs">
          <Pencil class="h-3.5 w-3.5" />
          ویرایش جلسه
        </button>
      </div>
    </div>

    <div class="card">
      <Pagination v-model:page="page" :total-pages="totalPages" />
    </div>

    <AppModal :open="editOpen" :title="editing ? 'ویرایش جلسه' : 'ثبت جلسه جدید'" wide @close="editOpen = false">
      <form @submit.prevent="save" class="grid gap-5 sm:grid-cols-2">
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">بیمار</label>
          <select v-model.number="form.patientId" class="input">
            <option v-for="p in patients" :key="p.id" :value="p.id">{{ p.name }}</option>
          </select>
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
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">شماره جلسه</label>
            <input v-model.number="form.sessionNumber" type="number" min="1" class="input" dir="ltr" />
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">از کل</label>
            <input v-model.number="form.sessionsTotal" type="number" min="1" class="input" dir="ltr" />
          </div>
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">تاریخ جلسه</label>
          <input v-model="form.date" type="date" class="input" dir="ltr" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">تاریخ پیگیری</label>
          <input v-model="form.followUpDate" type="date" class="input" dir="ltr" />
        </div>
        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">پیشرفت: {{ form.progress.toLocaleString("fa-IR") }}٪</label>
          <input v-model.number="form.progress" type="range" min="0" max="100" step="5" class="w-full accent-burgundy-700" dir="ltr" />
        </div>
        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">یادداشت جلسه *</label>
          <textarea v-model="form.notes" rows="3" class="input resize-none"></textarea>
        </div>
        <div class="flex gap-3 sm:col-span-2">
          <button type="submit" class="btn-primary flex-1">ذخیره</button>
          <button type="button" @click="editOpen = false" class="btn-ghost flex-1">انصراف</button>
        </div>
      </form>
    </AppModal>
  </div>
</template>
