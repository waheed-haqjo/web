<script setup lang="ts">
import { ref } from "vue";
import { Save, CheckCircle2, XCircle, Star } from "lucide-vue-next";
import { siteContent } from "@/data/content";
import { testimonials, doctors, treatments, gallery } from "@/data/mock";
import { useToastStore } from "@/stores/toast";
import FilterTabs from "@/components/ui/FilterTabs.vue";

const toast = useToastStore();
const tab = ref("home");

const TABS = [
  { label: "صفحه اصلی", value: "home" },
  { label: "درباره ما", value: "about" },
  { label: "پزشکان", value: "doctors" },
  { label: "خدمات", value: "services" },
  { label: "گالری", value: "gallery" },
  { label: "نظرات", value: "testimonials" },
  { label: "تماس", value: "contact" },
  { label: "سئو", value: "seo" },
];

const content = ref({ ...siteContent });

const T_TABS = [
  { label: "همه", value: "all" },
  { label: "منتشر شده", value: "pub" },
  { label: "پیش‌نویس", value: "draft" },
];
const tFilter = ref("all");

function togglePub(t: (typeof testimonials)[number]) {
  t.published = !t.published;
  toast.show(t.published ? "نظر منتشر شد" : "نظر از انتشار خارج شد", "info");
}

function saveSection() {
  toast.show("محتوا ذخیره شد (نمایشی)");
}
</script>

<template>
  <div class="space-y-6">
    <FilterTabs v-model="tab" :items="TABS" />

    <!-- Homepage content -->
    <div v-if="tab === 'home'" class="card p-7">
      <h2 class="mb-6 font-bold text-charcoal">محتوای صفحه اصلی</h2>
      <div class="grid max-w-3xl gap-5">
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">تیتر هیرو</label>
          <input v-model="content.heroTitle" class="input" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">زیرتیتر هیرو</label>
          <textarea v-model="content.heroSubtitle" rows="2" class="input resize-none"></textarea>
        </div>
        <div class="flex gap-3">
          <button @click="saveSection" class="btn-primary">
            <Save class="h-4 w-4" />
            ذخیره تغییرات
          </button>
        </div>
      </div>
    </div>

    <!-- About -->
    <div v-else-if="tab === 'about'" class="card p-7">
      <h2 class="mb-6 font-bold text-charcoal">درباره بیمارستان</h2>
      <div class="grid max-w-3xl gap-5">
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">تیتر</label>
          <input v-model="content.aboutTitle" class="input" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">متن معرفی</label>
          <textarea v-model="content.aboutText" rows="4" class="input resize-none"></textarea>
        </div>
        <button @click="saveSection" class="btn-primary w-fit">
          <Save class="h-4 w-4" />
          ذخیره تغییرات
        </button>
      </div>
    </div>

    <!-- Doctors -->
    <div v-else-if="tab === 'doctors'" class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full min-w-[600px]">
          <thead class="border-b border-charcoal/5 bg-ivory/60">
            <tr>
              <th class="th">پزشک</th>
              <th class="th">تخصص</th>
              <th class="th">تلفن</th>
              <th class="th">وضعیت</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-charcoal/5">
            <tr v-for="d in doctors" :key="d.id" class="transition-colors hover:bg-ivory/50">
              <td class="td">
                <div class="flex items-center gap-3">
                  <img :src="d.image" :alt="d.name" class="h-10 w-10 rounded-xl object-cover object-top" />
                  <span class="font-semibold text-charcoal">{{ d.name }}</span>
                </div>
              </td>
              <td class="td">{{ d.specialty }}</td>
              <td class="td">{{ d.phone }}</td>
              <td class="td">
                <span
                  class="rounded-full px-3 py-1 text-xs font-semibold"
                  :class="d.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-charcoal/5 text-charcoal/40'"
                >
                  {{ d.isActive ? "نمایش در سایت" : "مخفی" }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Services -->
    <div v-else-if="tab === 'services'" class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full min-w-[600px]">
          <thead class="border-b border-charcoal/5 bg-ivory/60">
            <tr>
              <th class="th">خدمت</th>
              <th class="th">دسته</th>
              <th class="th">قیمت (افغانی)</th>
              <th class="th">وضعیت</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-charcoal/5">
            <tr v-for="t in treatments" :key="t.id" class="transition-colors hover:bg-ivory/50">
              <td class="td font-semibold text-charcoal">{{ t.name }}</td>
              <td class="td">{{ t.category }}</td>
              <td class="td" dir="ltr">{{ t.price.toLocaleString("fa-IR") }}</td>
              <td class="td">
                <span
                  class="rounded-full px-3 py-1 text-xs font-semibold"
                  :class="t.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-charcoal/5 text-charcoal/40'"
                >
                  {{ t.isActive ? "فعال" : "غیرفعال" }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Gallery -->
    <div v-else-if="tab === 'gallery'" class="card p-7">
      <div class="grid gap-5 sm:grid-cols-3">
        <div v-for="g in gallery" :key="g.id" class="overflow-hidden rounded-2xl border border-charcoal/5">
          <div class="grid grid-cols-2">
            <img :src="g.beforeImage" alt="قبل" class="aspect-square w-full object-cover" />
            <img :src="g.afterImage" alt="بعد" class="aspect-square w-full object-cover" />
          </div>
          <div class="flex items-center justify-between p-3.5">
            <span class="text-xs font-semibold text-charcoal">{{ g.title }}</span>
            <span
              class="rounded-full px-2.5 py-1 text-[10px] font-bold"
              :class="g.published ? 'bg-emerald-50 text-emerald-600' : 'bg-charcoal/5 text-charcoal/40'"
            >
              {{ g.published ? "منتشر شده" : "پیش‌نویس" }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Testimonials -->
    <div v-else-if="tab === 'testimonials'" class="space-y-5">
      <FilterTabs v-model="tFilter" :items="T_TABS" />
      <div class="grid gap-5 lg:grid-cols-2">
        <div v-for="t in testimonials" :key="t.id" class="card p-6">
          <div class="flex items-start justify-between">
            <div>
              <h3 class="font-bold text-charcoal">{{ t.name }}</h3>
              <p class="mt-0.5 text-xs text-gold-600">{{ t.treatment }}</p>
            </div>
            <div class="flex gap-0.5">
              <Star v-for="i in t.rating" :key="i" class="h-4 w-4 fill-gold-400 text-gold-400" />
            </div>
          </div>
          <p class="mt-3 text-sm leading-7 text-charcoal/70">«{{ t.text }}»</p>
          <button
            @click="togglePub(t)"
            class="mt-4 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all"
            :class="t.published ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' : 'bg-charcoal/5 text-charcoal/50 hover:bg-charcoal/10'"
          >
            <component :is="t.published ? CheckCircle2 : XCircle" class="h-3.5 w-3.5" />
            {{ t.published ? "منتشر شده" : "انتشار" }}
          </button>
        </div>
      </div>
    </div>

    <!-- Contact -->
    <div v-else-if="tab === 'contact'" class="card p-7">
      <h2 class="mb-6 font-bold text-charcoal">اطلاعات تماس</h2>
      <div class="grid max-w-3xl gap-5 sm:grid-cols-2">
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">تلفن</label>
          <input v-model="content.contactPhone" class="input" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">ایمیل</label>
          <input v-model="content.contactEmail" class="input" dir="ltr" />
        </div>
        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">آدرس</label>
          <input v-model="content.contactAddress" class="input" />
        </div>
        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">ساعات کاری</label>
          <input v-model="content.workingHours" class="input" />
        </div>
        <div class="sm:col-span-2">
          <button @click="saveSection" class="btn-primary">
            <Save class="h-4 w-4" />
            ذخیره تغییرات
          </button>
        </div>
      </div>
    </div>

    <!-- SEO -->
    <div v-else class="card p-7">
      <h2 class="mb-6 font-bold text-charcoal">تنظیمات سئو</h2>
      <div class="grid max-w-3xl gap-5">
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">عنوان صفحه (Title)</label>
          <input v-model="content.seoTitle" class="input" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">توضیحات متا (Meta Description)</label>
          <textarea v-model="content.seoDescription" rows="3" class="input resize-none"></textarea>
        </div>
        <button @click="saveSection" class="btn-primary w-fit">
          <Save class="h-4 w-4" />
          ذخیره تغییرات
        </button>
      </div>
    </div>
  </div>
</template>
