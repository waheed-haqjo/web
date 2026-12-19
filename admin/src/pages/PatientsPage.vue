<script setup lang="ts">
import { ref, computed } from "vue";
import { Plus, Search, Eye, Phone, Mail, MapPin } from "lucide-vue-next";
import { patients } from "@/data/mock";
import { useToastStore } from "@/stores/toast";
import Pagination from "@/components/ui/Pagination.vue";
import AppModal from "@/components/ui/AppModal.vue";
import ConfirmDialog from "@/components/ui/ConfirmDialog.vue";
import type { Patient } from "@/types";

const toast = useToastStore();
const search = ref("");
const page = ref(1);
const PER_PAGE = 6;

const filtered = computed(() => {
  const q = search.value.trim();
  return patients.filter((p) => !q || p.name.includes(q) || p.phone.includes(q));
});
const totalPages = computed(() => Math.ceil(filtered.value.length / PER_PAGE) || 1);
const paged = computed(() =>
  filtered.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE)
);

const selected = ref<Patient | null>(null);
const tab = ref<"info" | "treatments" | "payments" | "notes">("info");
const deleteOpen = ref(false);
const createOpen = ref(false);
const form = ref({ name: "", phone: "", email: "", city: "کابل", age: 25 });

function money(n: number) {
  return `${n.toLocaleString("fa-IR")} افغانی`;
}

function removePatient() {
  deleteOpen.value = false;
  toast.show("بیمار حذف شد (نمایشی)", "info");
}
function createPatient() {
  if (!form.value.name.trim() || !form.value.phone.trim()) {
    toast.show("نام و شماره تماس الزامی است", "error");
    return;
  }
  createOpen.value = false;
  toast.show("بیمار جدید ثبت شد (نمایشی)");
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div class="relative flex-1 sm:max-w-sm">
        <Search class="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/35" />
        <input v-model="search" placeholder="جستجوی نام یا شماره…" class="input pr-10" />
      </div>
      <button @click="createOpen = true" class="btn-primary sm:mr-auto">
        <Plus class="h-4 w-4" />
        بیمار جدید
      </button>
    </div>

    <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      <div
        v-for="p in paged"
        :key="p.id"
        class="card group cursor-pointer p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-burgundy-900/10"
        @click="selected = p"
      >
        <div class="flex items-center justify-between">
          <span class="grid h-14 w-14 place-items-center rounded-2xl bg-burgundy-700 text-lg font-bold text-white">
            {{ p.name.slice(0, 1) }}
          </span>
          <button
            @click.stop="selected = p"
            class="grid h-9 w-9 place-items-center rounded-lg text-charcoal/40 opacity-0 transition-all hover:bg-sky-50 hover:text-sky-600 group-hover:opacity-100"
            aria-label="مشاهده پروفایل"
          >
            <Eye class="h-4 w-4" />
          </button>
        </div>
        <h3 class="mt-4 font-bold text-charcoal">{{ p.name }}</h3>
        <p class="mt-1 text-xs text-charcoal/50">{{ p.age.toLocaleString("fa-IR") }} سال — {{ p.city }}</p>
        <div class="mt-4 space-y-1.5 border-t border-charcoal/5 pt-4 text-xs text-charcoal/60">
          <p class="flex items-center gap-2"><Phone class="h-3.5 w-3.5" /> {{ p.phone }}</p>
          <p class="flex items-center gap-2" dir="ltr"><Mail class="h-3.5 w-3.5 shrink-0" /> {{ p.email }}</p>
        </div>
      </div>
    </div>

    <div class="card">
      <Pagination v-model:page="page" :total-pages="totalPages" />
    </div>

    <!-- Profile modal -->
    <AppModal :open="!!selected" :title="`پروفایل ${selected?.name ?? ''}`" wide @close="selected = null">
      <div v-if="selected">
        <div class="mb-6 flex flex-wrap items-center gap-5 rounded-2xl bg-gradient-to-l from-burgundy-800 to-burgundy-700 p-6 text-white">
          <span class="grid h-16 w-16 place-items-center rounded-2xl bg-white/15 text-xl font-bold">
            {{ selected.name.slice(0, 1) }}
          </span>
          <div>
            <h3 class="text-lg font-bold">{{ selected.name }}</h3>
            <p class="mt-1 text-xs text-champagne-200">
              {{ selected.gender === "female" ? "زن" : "مرد" }} — {{ selected.age.toLocaleString("fa-IR") }} سال — گروه خونی {{ selected.bloodType }}
            </p>
          </div>
        </div>

        <div class="mb-6 grid gap-3 sm:grid-cols-2">
          <div class="flex items-center gap-3 rounded-xl border border-charcoal/5 p-3.5 text-sm">
            <Phone class="h-4 w-4 text-burgundy-700" /> {{ selected.phone }}
          </div>
          <div class="flex items-center gap-3 rounded-xl border border-charcoal/5 p-3.5 text-sm" dir="ltr">
            <Mail class="h-4 w-4 shrink-0 text-burgundy-700" /> {{ selected.email }}
          </div>
          <div class="flex items-center gap-3 rounded-xl border border-charcoal/5 p-3.5 text-sm sm:col-span-2">
            <MapPin class="h-4 w-4 text-burgundy-700" /> {{ selected.city }}، {{ selected.address }}
          </div>
        </div>

        <div class="flex flex-wrap gap-2 border-b border-charcoal/5 pb-4">
          <button
            v-for="t in [
              { k: 'info', l: 'تاریخ درمان' },
              { k: 'treatments', l: 'درمان‌ها' },
              { k: 'payments', l: 'پرداخت‌ها' },
              { k: 'notes', l: 'یادداشت‌ها' },
            ]"
            :key="t.k"
            @click="tab = t.k as typeof tab"
            class="rounded-full px-4 py-1.5 text-xs font-semibold transition-all"
            :class="tab === t.k ? 'bg-burgundy-700 text-white' : 'bg-ivory text-charcoal/60 hover:text-burgundy-700'"
          >
            {{ t.l }}
          </button>
        </div>

        <div class="pt-5">
          <!-- Treatments -->
          <div v-if="tab === 'treatments'" class="space-y-3">
            <p v-if="!selected.treatments.length" class="py-6 text-center text-sm text-charcoal/40">درمانی ثبت نشده</p>
            <div v-for="tr in selected.treatments" :key="tr.id" class="rounded-xl border border-charcoal/5 p-4">
              <div class="flex items-center justify-between">
                <p class="text-sm font-bold text-charcoal">{{ tr.name }}</p>
                <span class="rounded-full bg-burgundy-50 px-3 py-1 text-[10px] font-semibold text-burgundy-700">{{ tr.status }}</span>
              </div>
              <p class="mt-1 text-xs text-charcoal/55">{{ tr.doctor }} — شروع: <span dir="ltr">{{ tr.date }}</span></p>
              <div class="mt-3 h-2 overflow-hidden rounded-full bg-charcoal/5">
                <div class="h-full rounded-full bg-gold-500" :style="{ width: `${(tr.sessionsDone / tr.sessionsTotal) * 100}%` }" />
              </div>
              <p class="mt-2 text-[11px] text-charcoal/50">
                {{ tr.sessionsDone.toLocaleString("fa-IR") }} از {{ tr.sessionsTotal.toLocaleString("fa-IR") }} جلسه
              </p>
            </div>
          </div>

          <!-- Payments -->
          <div v-else-if="tab === 'payments'" class="space-y-3">
            <p v-if="!selected.payments.length" class="py-6 text-center text-sm text-charcoal/40">پرداختی ثبت نشده</p>
            <div v-for="pay in selected.payments" :key="pay.id" class="flex items-center justify-between rounded-xl border border-charcoal/5 p-4">
              <div>
                <p class="text-sm font-semibold text-charcoal">{{ money(pay.amount) }}</p>
                <p class="mt-0.5 text-xs text-charcoal/50">{{ pay.description }} — <span dir="ltr">{{ pay.date }}</span></p>
              </div>
              <span
                class="rounded-full px-3 py-1 text-[10px] font-semibold"
                :class="pay.status === 'paid' ? 'bg-emerald-50 text-emerald-600' : pay.status === 'partial' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-500'"
              >
                {{ pay.status === "paid" ? "پرداخت شده" : pay.status === "partial" ? "پرداخت جزئی" : "پرداخت نشده" }}
              </span>
            </div>
          </div>

          <!-- Notes -->
          <div v-else-if="tab === 'notes'" class="space-y-3">
            <p v-if="!selected.notes.length" class="py-6 text-center text-sm text-charcoal/40">یادداشتی ثبت نشده</p>
            <div v-for="n in selected.notes" :key="n.id" class="rounded-xl bg-champagne-100/50 p-4">
              <p class="text-sm leading-7 text-charcoal/75">{{ n.text }}</p>
              <p class="mt-2 text-[10px] text-charcoal/40">{{ n.author }} — <span dir="ltr">{{ n.date }}</span></p>
            </div>
          </div>

          <!-- Basic info -->
          <div v-else class="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
            <div class="rounded-xl bg-ivory p-4">
              <p class="text-xs text-charcoal/50">آلرژی</p>
              <p class="mt-1 font-semibold text-charcoal">{{ selected.allergies }}</p>
            </div>
            <div class="rounded-xl bg-ivory p-4">
              <p class="text-xs text-charcoal/50">گروه خونی</p>
              <p class="mt-1 font-semibold text-charcoal" dir="ltr">{{ selected.bloodType }}</p>
            </div>
            <div class="rounded-xl bg-ivory p-4">
              <p class="text-xs text-charcoal/50">عضویت از</p>
              <p class="mt-1 font-semibold text-charcoal" dir="ltr">{{ selected.joinedAt }}</p>
            </div>
          </div>
        </div>
      </div>
    </AppModal>

    <!-- Create modal -->
    <AppModal :open="createOpen" title="ثبت بیمار جدید" @close="createOpen = false">
      <form @submit.prevent="createPatient" class="grid gap-5">
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">نام و تخلص *</label>
          <input v-model="form.name" class="input" placeholder="مثلاً: مریم احمدی" />
        </div>
        <div class="grid gap-5 sm:grid-cols-2">
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">شماره تماس *</label>
            <input v-model="form.phone" class="input" dir="ltr" placeholder="0790 123 456" />
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">سن</label>
            <input v-model.number="form.age" type="number" min="1" max="120" class="input" dir="ltr" />
          </div>
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">ایمیل</label>
          <input v-model="form.email" type="email" class="input" dir="ltr" placeholder="name@example.com" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">شهر</label>
          <select v-model="form.city" class="input">
            <option>کابل</option>
            <option>هرات</option>
            <option>مزار شریف</option>
            <option>جلال‌آباد</option>
            <option>قندهار</option>
          </select>
        </div>
        <div class="flex gap-3">
          <button type="submit" class="btn-primary flex-1">ثبت</button>
          <button type="button" @click="createOpen = false" class="btn-ghost flex-1">انصراف</button>
        </div>
      </form>
    </AppModal>

    <ConfirmDialog
      :open="deleteOpen"
      title="حذف بیمار"
      message="آیا از حذف این بیمار مطمئن هستید؟ تمام سوابق مرتبط حذف خواهد شد."
      @confirm="removePatient"
      @close="deleteOpen = false"
    />
  </div>
</template>
