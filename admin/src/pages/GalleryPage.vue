<script setup lang="ts">
import { ref, computed } from "vue";
import { Eye, CheckCircle2, XCircle, Plus } from "lucide-vue-next";
import { gallery } from "@/data/mock";
import { useToastStore } from "@/stores/toast";
import FilterTabs from "@/components/ui/FilterTabs.vue";
import AppModal from "@/components/ui/AppModal.vue";
import type { GalleryItem } from "@/types";

const toast = useToastStore();
const pubFilter = ref("all");
const preview = ref<GalleryItem | null>(null);
const createOpen = ref(false);
const form = ref({ title: "", category: "صورت", beforeImage: "", afterImage: "" });

const TABS = [
  { label: "همه", value: "all" },
  { label: "منتشر شده", value: "pub" },
  { label: "پیش‌نویس", value: "draft" },
];

const CATS = ["صورت", "لیزر", "پوست", "بدن", "مو"];

const filtered = computed(() =>
  gallery.filter((g) => {
    if (pubFilter.value === "pub") return g.published;
    if (pubFilter.value === "draft") return !g.published;
    return true;
  })
);

function togglePub(g: GalleryItem) {
  g.published = !g.published;
  toast.show(g.published ? "در گالری سایت منتشر شد" : "از گالری حذف شد", "info");
}
function save() {
  if (!form.value.title.trim() || !form.value.beforeImage || !form.value.afterImage) {
    toast.show("عنوان و هر دو تصویر الزامی است", "error");
    return;
  }
  gallery.unshift({
    id: Date.now(),
    ...form.value,
    published: false,
    createdAt: "2026-12-19",
  });
  createOpen.value = false;
  toast.show("مورد جدید به گالری اضافه شد (نمایشی)");
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
      <FilterTabs v-model="pubFilter" :items="TABS" />
      <button @click="createOpen = true" class="btn-primary sm:mr-auto">
        <Plus class="h-4 w-4" />
        افزودن به گالری
      </button>
    </div>

    <div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      <div v-for="g in filtered" :key="g.id" class="card overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-burgundy-900/10">
        <div class="relative grid grid-cols-2 gap-0.5">
          <img :src="g.beforeImage" :alt="`قبل - ${g.title}`" class="aspect-square w-full object-cover" />
          <img :src="g.afterImage" :alt="`بعد - ${g.title}`" class="aspect-square w-full object-cover" />
          <span class="absolute bottom-2 right-2 rounded-full bg-burgundy-900/70 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur">قبل</span>
          <span class="absolute bottom-2 left-2 rounded-full bg-gold-500/90 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur">بعد</span>
          <button @click="preview = g" class="absolute inset-0 grid place-items-center bg-burgundy-900/0 opacity-0 transition-all hover:bg-burgundy-900/40 hover:opacity-100" aria-label="پیش‌نمایش">
            <Eye class="h-8 w-8 text-white" />
          </button>
        </div>
        <div class="p-5">
          <div class="flex items-center justify-between">
            <h3 class="font-bold text-charcoal">{{ g.title }}</h3>
            <span class="rounded-full bg-burgundy-50 px-2.5 py-1 text-[10px] font-semibold text-burgundy-700">{{ g.category }}</span>
          </div>
          <p class="mt-1.5 text-[11px] text-charcoal/45" dir="ltr">{{ g.createdAt }}</p>
          <div class="mt-4 flex gap-2 border-t border-charcoal/5 pt-4">
            <button
              @click="togglePub(g)"
              class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all"
              :class="g.published ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' : 'bg-charcoal/5 text-charcoal/50 hover:bg-charcoal/10'"
            >
              <component :is="g.published ? CheckCircle2 : XCircle" class="h-3.5 w-3.5" />
              {{ g.published ? "منتشر شده" : "انتشار" }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Preview modal -->
    <AppModal :open="!!preview" :title="preview?.title ?? ''" wide @close="preview = null">
      <div v-if="preview" class="space-y-4">
        <div class="grid grid-cols-2 gap-3">
          <figure>
            <img :src="preview.beforeImage" alt="قبل" class="aspect-[4/5] w-full rounded-2xl object-cover" />
            <figcaption class="mt-2 text-center text-xs font-semibold text-charcoal/50">قبل از درمان</figcaption>
          </figure>
          <figure>
            <img :src="preview.afterImage" alt="بعد" class="aspect-[4/5] w-full rounded-2xl object-cover" />
            <figcaption class="mt-2 text-center text-xs font-semibold text-gold-600">بعد از درمان</figcaption>
          </figure>
        </div>
        <p class="text-center text-xs text-charcoal/50">دسته‌بندی: {{ preview.category }}</p>
      </div>
    </AppModal>

    <!-- Create modal -->
    <AppModal :open="createOpen" title="افزودن مورد جدید" wide @close="createOpen = false">
      <form @submit.prevent="save" class="grid gap-5 sm:grid-cols-2">
        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">عنوان *</label>
          <input v-model="form.title" class="input" placeholder="مثلاً: نتیجه جوانسازی صورت" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">دسته‌بندی</label>
          <select v-model="form.category" class="input">
            <option v-for="c in CATS" :key="c">{{ c }}</option>
          </select>
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">آدرس تصویر قبل *</label>
          <input v-model="form.beforeImage" class="input" dir="ltr" placeholder="https://…" />
        </div>
        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">آدرس تصویر بعد *</label>
          <input v-model="form.afterImage" class="input" dir="ltr" placeholder="https://…" />
        </div>
        <div class="flex gap-3 sm:col-span-2">
          <button type="submit" class="btn-primary flex-1">ذخیره</button>
          <button type="button" @click="createOpen = false" class="btn-ghost flex-1">انصراف</button>
        </div>
      </form>
    </AppModal>
  </div>
</template>
