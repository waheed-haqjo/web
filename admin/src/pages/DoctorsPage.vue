<script setup lang="ts">
import { ref, computed } from "vue";
import { Plus, Pencil, Phone, Mail, Award, Star } from "lucide-vue-next";
import { doctors, appointments } from "@/data/mock";
import { useToastStore } from "@/stores/toast";
import AppModal from "@/components/ui/AppModal.vue";
import type { Doctor } from "@/types";

const toast = useToastStore();
const selected = ref<Doctor | null>(null);
const editOpen = ref(false);
const createOpen = ref(false);
const editing = ref<Doctor | null>(null);
const form = ref({ name: "", specialty: "", phone: "", email: "", experienceYears: 5 });

const apptCount = (docId: number) =>
  computed(() => appointments.filter((a) => a.doctorId === docId).length);

function openEdit(d: Doctor) {
  editing.value = d;
  form.value = {
    name: d.name,
    specialty: d.specialty,
    phone: d.phone,
    email: d.email,
    experienceYears: d.experienceYears,
  };
  editOpen.value = true;
}
function save() {
  if (!form.value.name.trim() || !form.value.specialty.trim()) {
    toast.show("نام و تخصص الزامی است", "error");
    return;
  }
  if (editing.value) {
    Object.assign(editing.value, form.value);
    toast.show("پروفایل پزشک به‌روزرسانی شد");
  } else {
    toast.show("پزشک جدید ثبت شد (نمایشی)");
  }
  editOpen.value = false;
  createOpen.value = false;
}
function toggleActive(d: Doctor) {
  d.isActive = !d.isActive;
  toast.show(d.isActive ? "پزشک فعال شد" : "پزشک غیرفعال شد", "info");
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex justify-end">
      <button @click="editing = null; createOpen = true" class="btn-primary">
        <Plus class="h-4 w-4" />
        پزشک جدید
      </button>
    </div>

    <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <div v-for="d in doctors" :key="d.id" class="card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-burgundy-900/10">
        <div class="relative h-44 overflow-hidden">
          <img :src="d.image" :alt="d.name" class="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105" />
          <span
            class="absolute top-3 right-3 rounded-full px-3 py-1 text-[10px] font-bold backdrop-blur"
            :class="d.isActive ? 'bg-emerald-500/90 text-white' : 'bg-charcoal/60 text-white'"
          >
            {{ d.isActive ? "فعال" : "غیرفعال" }}
          </span>
        </div>
        <div class="p-5">
          <h3 class="font-bold text-charcoal">{{ d.name }}</h3>
          <p class="mt-1 flex items-center gap-1.5 text-xs text-gold-600">
            <Award class="h-3.5 w-3.5" />
            {{ d.specialty }}
          </p>
          <div class="mt-3 flex items-center gap-1 text-xs text-charcoal/50">
            <Star class="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
            {{ d.experienceYears.toLocaleString("fa-IR") }} سال تجربه —
            {{ apptCount(d.id).value.toLocaleString("fa-IR") }} نوبت
          </div>
          <div class="mt-4 flex gap-2 border-t border-charcoal/5 pt-4">
            <button @click="selected = d" class="btn-ghost flex-1 px-3 py-2 text-xs">برنامه کاری</button>
            <button @click="openEdit(d)" class="btn-ghost grid h-9 w-9 place-items-center p-0" aria-label="ویرایش">
              <Pencil class="h-4 w-4" />
            </button>
            <button
              @click="toggleActive(d)"
              class="btn-ghost px-3 py-2 text-xs"
              :class="d.isActive ? 'text-red-500' : 'text-emerald-600'"
            >
              {{ d.isActive ? "غیرفعال" : "فعال" }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Schedule modal -->
    <AppModal :open="!!selected" :title="`برنامه کاری — ${selected?.name ?? ''}`" @close="selected = null">
      <div v-if="selected" class="space-y-3">
        <div class="flex items-center gap-3 rounded-xl bg-ivory p-4 text-sm">
          <Phone class="h-4 w-4 text-burgundy-700" /> {{ selected.phone }}
          <Mail class="mr-auto h-4 w-4 text-burgundy-700" />
          <span dir="ltr">{{ selected.email }}</span>
        </div>
        <div v-for="day in selected.schedule" :key="day.day" class="flex items-center justify-between rounded-xl border border-charcoal/5 p-4">
          <span class="text-sm font-semibold text-charcoal">{{ day.day }}</span>
          <span
            class="rounded-full px-3 py-1 text-xs font-medium"
            :class="day.active ? 'bg-emerald-50 text-emerald-600' : 'bg-charcoal/5 text-charcoal/40'"
          >
            {{ day.active ? `${day.from} — ${day.to}` : "تعطیل" }}
          </span>
        </div>
      </div>
    </AppModal>

    <!-- Edit/Create modal -->
    <AppModal :open="editOpen || createOpen" :title="editing ? 'ویرایش پزشک' : 'ثبت پزشک جدید'" @close="editOpen = false; createOpen = false">
      <form @submit.prevent="save" class="grid gap-5">
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">نام *</label>
          <input v-model="form.name" class="input" placeholder="دکتر …" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">تخصص *</label>
          <input v-model="form.specialty" class="input" />
        </div>
        <div class="grid gap-5 sm:grid-cols-2">
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">تلفن</label>
            <input v-model="form.phone" class="input" dir="ltr" />
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">سال تجربه</label>
            <input v-model.number="form.experienceYears" type="number" min="0" class="input" dir="ltr" />
          </div>
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">ایمیل</label>
          <input v-model="form.email" type="email" class="input" dir="ltr" />
        </div>
        <div class="flex gap-3">
          <button type="submit" class="btn-primary flex-1">ذخیره</button>
          <button type="button" @click="editOpen = false; createOpen = false" class="btn-ghost flex-1">انصراف</button>
        </div>
      </form>
    </AppModal>
  </div>
</template>
