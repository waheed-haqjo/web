import { createRouter, createWebHistory } from "vue-router";
import AdminLayout from "@/layouts/AdminLayout.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/admin",
      component: AdminLayout,
      children: [
        { path: "", name: "dashboard", component: () => import("@/pages/DashboardPage.vue"), meta: { title: "داشبورد" } },
        { path: "appointments", name: "appointments", component: () => import("@/pages/AppointmentsPage.vue"), meta: { title: "مدیریت نوبت‌ها" } },
        { path: "patients", name: "patients", component: () => import("@/pages/PatientsPage.vue"), meta: { title: "مدیریت بیماران" } },
        { path: "doctors", name: "doctors", component: () => import("@/pages/DoctorsPage.vue"), meta: { title: "مدیریت پزشکان" } },
        { path: "services", name: "services", component: () => import("@/pages/ServicesPage.vue"), meta: { title: "خدمات و درمان‌ها" } },
        { path: "sessions", name: "sessions", component: () => import("@/pages/SessionsPage.vue"), meta: { title: "جلسات درمان" } },
        { path: "gallery", name: "gallery", component: () => import("@/pages/GalleryPage.vue"), meta: { title: "گالری قبل و بعد" } },
        { path: "payments", name: "payments", component: () => import("@/pages/PaymentsPage.vue"), meta: { title: "پرداخت‌ها و فاکتورها" } },
        { path: "staff", name: "staff", component: () => import("@/pages/StaffPage.vue"), meta: { title: "مدیریت کارکنان" } },
        { path: "reports", name: "reports", component: () => import("@/pages/ReportsPage.vue"), meta: { title: "گزارش‌ها و تحلیل" } },
        { path: "content", name: "content", component: () => import("@/pages/ContentPage.vue"), meta: { title: "مدیریت محتوا" } },
        { path: "settings", name: "settings", component: () => import("@/pages/SettingsPage.vue"), meta: { title: "تنظیمات بیمارستان" } },
      ],
    },
    { path: "/:pathMatch(.*)*", redirect: "/admin" },
  ],
});

router.afterEach((to) => {
  document.title = to.meta.title
    ? `${to.meta.title} | پنل مدیریت رویال بیوتی`
    : "پنل مدیریت رویال بیوتی";
});

export default router;
