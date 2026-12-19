<script setup lang="ts">
import { ref, computed } from "vue";
import { Plus, Pencil, Clock, Tag, CheckCircle2, XCircle, Trash2 } from "lucide-vue-next";
import { treatments } from "@/data/mock";
import { useToastStore } from "@/stores/toast";
import FilterTabs from "@/components/ui/FilterTabs.vue";
import AppModal from "@/components/ui/AppModal.vue";
import ConfirmDialog from "@/components/ui/ConfirmDialog.vue";
import type { Treatment } from "@/types";

const toast = useToastStore();
const category = ref("all");
const editOpen = ref(false);
const deleteOpen = ref(false);
const target = ref<Treatment | null>(null);
const editing = ref<Treatment | null>(null);

const form = ref({ name: "", category: "صورت", price: 10000, durationMinutes: 60, description: "" });

const CATS = [
  { label: "همه", value: "all" },
  ...Array.from(new Set(treatments.map((t) => t.category))).map((c) => ({ label: c, value: c })),
];

const filtered = computed(() =>
  category.value === "all" ? treatments : treatments.filter((t) => t.category === category.value)
);

const totalRevenue = computed(() =>
  treatments.filter((t) => t.isActive).reduce((s, t) => s + t.price, 0)
);

function openEdit(t: Treatment) {
  editing.value = t;
  form.value = { name: t.name, category: t.category, price: t.price, durationMinutes: t.durationMinutes, description: t.description };
  editOpen.value = true;
}
function save() {
  if (!form.value.name.trim()) {
    toast.show("نام خدمت الزامی است", "error");
    return;
  }
  if (editing.value) {
    Object.assign(editing.value, form.value);
    toast.show("خدمت به‌روزرسانی شد");
  } else {
    toast.show("خدمت جدید ثبت شد (نمایشی)");
  }
  editOpen.value = false;
}
function toggle(t: Treatment) {
  t.isActive = !t.isActive;
  toast.show(t.isActive ? "خدمت فعال شد" : "خدمت غیرفعال شد", "info");
}
function confirmDelete() {
  const idx = treatments.findIndex((t) => t.id === target.value?.id);
  if (idx > -1) treatments.splice(idx, 1);
  deleteOpen.value = false;
  toast.show("خدمت حذف شد (نمایشی)", "info");
}
</script>

<template>
  <div class="space-y-6">
    <div class="grid gap-5 sm:grid-cols-3">
      <div class="card p-5">
        <p class="text-xs text-charcoal/50">تعداد خدمات فعال</p>
        <p class="mt-2 text-2xl font-extrabold text-charcoal">
          {{ treatments.filter((t) => t.isActive).length.toLocaleString("fa-IR") }}
        </p>
      </div>
      <div class="card p-5">
        <p class="text-xs text-charcoal/50">مجموع قیمت خدمات فعال</p>
        <p class="mt-2 text-2xl font-extrabold text-burgundy-700" dir="ltr">
          {{ totalRevenue.toLocaleString("fa-IR") }} AFN
        </p>
      </div>
      <div class="card p-5">
        <p class="text-xs text-charcoal/50">دسته‌بندی‌ها</p>
        <p class="mt-2 text-2xl font-extrabold text-charcoal">
          {{ (CATS.length - 1).toLocaleString("fa-IR") }}
        </p>
      </div>
    </div>

    <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
      <FilterTabs v-model="category" :items="CATS" />
      <button @click="editing = null; form = { name: '', category: 'صورت', price: 10000, durationMinutes: 60, description: '' }; editOpen = true" class="btn-primary sm:mr-auto">
        <Plus class="h-4 w-4" />
        خدمت جدید
      </button>
    </div>

    <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <div v-for="t in filtered" :key="t.id" class="card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-burgundy-900/10">
        <div class="relative h-36">
          <img :src="t.image" :alt="t.name" class="h-full w-full object-cover" />
          <span class="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-burgundy-700 backdrop-blur">
            <Tag class="h-3 w-3" />
            {{ t.category }}
          </span>
          <span
            class="absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-bold backdrop-blur"
            :class="t.isActive ? 'bg-emerald-500/90 text-white' : 'bg-charcoal/60 text-white'"
          >
            {{ t.isActive ? "فعال" : "غیرفعال" }}
          </span>
        </div>
        <div class="p-5">
          <h3 class="font-bold text-charcoal">{{ t.name }}</h3>
          <p class="mt-1.5 line-clamp-2 text-xs leading-6 text-charcoal/55">{{ t.description }}</p>
          <div class="mt-3 flex items-center justify-between text-xs">
            <span class="font-bold text-burgundy-700" dir="ltr">{{ t.price.toLocaleString("fa-IR") }} AFN</span>
            <span class="inline-flex items-center gap-1 text-charcoal/50">
              <Clock class="h-3.5 w-3.5" />
              {{ t.durationMinutes.toLocaleString("fa-IR") }} دقیقه
            </span>
          </div>
          <div class="mt-4 flex gap-2 border-t border-charcoal/5 pt-4">
            <button @click="openEdit(t)" class="btn-ghost flex-1 px-3 py-2 text-xs">ویرایش</button>
            <button @click="toggle(t)" class="grid h-9 w-9 place-items-center rounded-xl border transition-colors"
              :class="t.isActive ? 'text-red-500 hover:bg-red-50' : 'text-emerald-600 hover:bg-emerald-50'"
              :aria-label="t.isActive ? 'غیرفعال‌سازی' : 'فعال‌سازی'">
              <component :is="t.isActive ? XCircle : CheckCircle2" class="h-4 w-4" />
            </button>
            <button @click="target = t; deleteOpen = true" class="btn-ghost grid h-9 w-9 place-items-center p-0 text-red-500" aria-label="حذف">
              <Trash2 class="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Edit modal -->
    <AppModal :open="editOpen" :title="editing ? 'ویرایش خدمت' : 'ثبت خدمت جدید'" wide @close="editOpen = false">
      <form @submit.prevent="save" class="grid gap-5 sm:grid-cols-2">
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">نام خدمت *</label>
          <input v-model="form.name" class="input" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">دسته‌بندی</label>
          <select v-model="form.category" class="input">
            <option v-for="c in CATS.slice(1)" :key="c.value" :value="c.value">{{ c.label }}</option>
          </select>
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">قیمت (افغانی)</label>
          <input v-model.number="form.price" type="number" min="0" class="input" dir="ltr" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">مدت (دقیقه)</label>
          <input v-model.number="form.durationMinutes" type="number" min="5" class="input" dir="ltr" />
        </div>
        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">توضیحات</label>
          <textarea v-model="form.description" rows="3" class="input resize-none"></textarea>
        </div>
        <div class="flex gap-3 sm:col-span-2">
          <button type="submit" class="btn-primary flex-1">ذخیره</button>
          <button type="button" @click="editOpen = false" class="btn-ghost flex-1">انصراف</button>
        </div>
      </form>
    </AppModal>

    <ConfirmDialog
      :open="deleteOpen"
      title="حذف خدمت"
      :message="`آیا از حذف خدمت «${target?.name ?? ''}» مطمئن هستید؟`"
      @confirm="confirmDelete"
      @close="deleteOpen = false"
    />
  </div>
</template>
