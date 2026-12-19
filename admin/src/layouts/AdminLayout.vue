<script setup lang="ts">
import { ref, computed } from "vue";
import { useRoute } from "vue-router";
import { useToastStore } from "@/stores/toast";
import Toast from "@/components/ui/Toast.vue";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Stethoscope,
  Sparkles,
  ClipboardList,
  Images,
  Wallet,
  UserCog,
  BarChart3,
  FileText,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  LogOut,
} from "lucide-vue-next";

const route = useRoute();
const toast = useToastStore();
const sidebarOpen = ref(false);

const NAV = [
  { to: "/admin", label: "داشبورد", icon: LayoutDashboard, exact: true },
  { to: "/admin/appointments", label: "نوبت‌ها", icon: CalendarDays },
  { to: "/admin/patients", label: "بیماران", icon: Users },
  { to: "/admin/doctors", label: "پزشکان", icon: Stethoscope },
  { to: "/admin/services", label: "خدمات و درمان‌ها", icon: Sparkles },
  { to: "/admin/sessions", label: "جلسات درمان", icon: ClipboardList },
  { to: "/admin/gallery", label: "گالری", icon: Images },
  { to: "/admin/payments", label: "پرداخت‌ها", icon: Wallet },
  { to: "/admin/staff", label: "کارکنان", icon: UserCog },
  { to: "/admin/reports", label: "گزارش‌ها", icon: BarChart3 },
  { to: "/admin/content", label: "مدیریت محتوا", icon: FileText },
  { to: "/admin/settings", label: "تنظیمات", icon: Settings },
];

const pageTitle = computed(
  () => (route.meta.title as string) ?? "داشبورد"
);

function logout() {
  toast.show("خروج انجام شد (نمایشی)", "info");
}
</script>

<template>
  <div class="min-h-screen bg-ivory">
    <!-- Sidebar -->
    <aside
      class="fixed inset-y-0 right-0 z-40 w-72 bg-burgundy-900 transition-transform duration-300 lg:translate-x-0"
      :class="sidebarOpen ? 'translate-x-0' : 'translate-x-full'"
    >
      <div class="flex h-20 items-center justify-between px-6">
        <div class="flex items-center gap-3">
          <span class="grid h-10 w-10 place-items-center rounded-full bg-champagne-300 text-burgundy-800 font-extrabold">
            ر
          </span>
          <div>
            <p class="font-bold text-white">رویال بیوتی</p>
            <p class="text-[10px] tracking-[0.2em] text-gold-400">پنل مدیریت</p>
          </div>
        </div>
        <button class="lg:hidden text-champagne-200" @click="sidebarOpen = false" aria-label="بستن">
          <X class="h-6 w-6" />
        </button>
      </div>

      <nav class="mt-4 space-y-1 overflow-y-auto px-3 pb-8" style="max-height: calc(100vh - 5rem)">
        <RouterLink
          v-for="item in NAV"
          :key="item.to"
          :to="item.to"
          @click="sidebarOpen = false"
          class="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all"
          :class="
            (item.exact ? route.path === item.to : route.path.startsWith(item.to))
              ? 'bg-burgundy-700 text-white shadow-lg shadow-black/20'
              : 'text-champagne-100/70 hover:bg-white/5 hover:text-white'
          "
        >
          <component :is="item.icon" class="h-5 w-5 shrink-0" />
          {{ item.label }}
        </RouterLink>
      </nav>
    </aside>

    <!-- Overlay (mobile) -->
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 z-30 bg-burgundy-900/50 backdrop-blur-sm lg:hidden"
      @click="sidebarOpen = false"
    />

    <!-- Main -->
    <div class="lg:pr-72">
      <header class="sticky top-0 z-20 glass-panel border-b border-charcoal/5">
        <div class="flex h-20 items-center gap-4 px-5 lg:px-8">
          <button
            class="lg:hidden grid h-11 w-11 place-items-center rounded-xl border border-charcoal/10 bg-white"
            @click="sidebarOpen = true"
            aria-label="منو"
          >
            <Menu class="h-5 w-5" />
          </button>

          <h1 class="text-xl font-extrabold text-charcoal">{{ pageTitle }}</h1>

          <div class="mr-auto flex items-center gap-3">
            <div class="relative hidden md:block">
              <Search class="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/35" />
              <input
                placeholder="جستجو…"
                class="w-56 rounded-xl border border-charcoal/10 bg-white py-2.5 pr-10 pl-4 text-sm outline-none transition-all focus:border-burgundy-600 focus:ring-4 focus:ring-burgundy-700/10"
              />
            </div>
            <button
              class="relative grid h-11 w-11 place-items-center rounded-xl border border-charcoal/10 bg-white text-charcoal/60 transition-colors hover:text-burgundy-700"
              aria-label="اعلان‌ها"
            >
              <Bell class="h-5 w-5" />
              <span class="absolute top-2.5 left-2.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
            </button>
            <div class="flex items-center gap-3 rounded-xl border border-charcoal/10 bg-white px-3 py-2">
              <span class="grid h-9 w-9 place-items-center rounded-full bg-burgundy-700 text-xs font-bold text-white">
                ف م
              </span>
              <div class="hidden sm:block">
                <p class="text-xs font-bold text-charcoal">فرشته محبت</p>
                <p class="text-[10px] text-charcoal/50">مدیر کل</p>
              </div>
              <button @click="logout" class="text-charcoal/40 transition-colors hover:text-red-500" aria-label="خروج">
                <LogOut class="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main class="p-5 lg:p-8">
        <RouterView />
      </main>
    </div>

    <Toast :message="toast.message" :type="toast.type" />
  </div>
</template>
