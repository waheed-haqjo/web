<script setup lang="ts">
import { ref } from "vue";
import { Plus, Pencil, Phone, Mail, ShieldCheck } from "lucide-vue-next";
import { staff } from "@/data/mock";
import { useToastStore } from "@/stores/toast";
import AppModal from "@/components/ui/AppModal.vue";
import ConfirmDialog from "@/components/ui/ConfirmDialog.vue";
import type { StaffMember } from "@/types";

const toast = useToastStore();
const editOpen = ref(false);
const deleteOpen = ref(false);
const target = ref<StaffMember | null>(null);
const editing = ref<StaffMember | null>(null);

const ALL_PERMS = ["همه دسترسی‌ها", "مدیریت نوبت‌ها", "مشاهده بیماران", "مدیریت پرداخت‌ها", "مدیریت جلسات", "مشاهده گزارش‌ها", "مدیریت محتوا"];
const ROLES = ["مدیر کل", "حسابدار", "منشی پذیرش", "پرستار ارشد", "مدیر محتوا"];

const form = ref({ name: "", role: ROLES[0], phone: "", email: "", permissions: [] as string[] });

function openEdit(s: StaffMember) {
  editing.value = s;
  form.value = { name: s.name, role: s.role, phone: s.phone, email: s.email, permissions: [...s.permissions] };
  editOpen.value = true;
}
function togglePerm(p: string) {
  const i = form.value.permissions.indexOf(p);
  if (i > -1) form.value.permissions.splice(i, 1);
  else form.value.permissions.push(p);
}
function save() {
  if (!form.value.name.trim()) {
    toast.show("نام کارمند الزامی است", "error");
    return;
  }
  if (!form.value.permissions.length) {
    toast.show("حداقل یک دسترسی انتخاب کنید", "error");
    return;
  }
  if (editing.value) {
    Object.assign(editing.value, form.value, { permissions: [...form.value.permissions] });
    toast.show("پروفایل کارمند به‌روزرسانی شد");
  } else {
    toast.show("کارمند جدید ثبت شد (نمایشی)");
  }
  editOpen.value = false;
}
function toggleActive(s: StaffMember) {
  s.isActive = !s.isActive;
  toast.show(s.isActive ? "حساب فعال شد" : "حساب غیرفعال شد", "info");
}
function confirmDelete() {
  const idx = staff.findIndex((s) => s.id === target.value?.id);
  if (idx > -1) staff.splice(idx, 1);
  deleteOpen.value = false;
  toast.show("کارمند حذف شد (نمایشی)", "info");
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex justify-end">
      <button @click="editing = null; form = { name: '', role: ROLES[0], phone: '', email: '', permissions: [] }; editOpen = true" class="btn-primary">
        <Plus class="h-4 w-4" />
        کارمند جدید
      </button>
    </div>

    <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <div v-for="s in staff" :key="s.id" class="card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-burgundy-900/10">
        <div class="flex items-center justify-between">
          <span class="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-burgundy-700 to-burgundy-500 text-lg font-bold text-white">
            {{ s.name.slice(0, 1) }}
          </span>
          <span
            class="rounded-full px-3 py-1 text-[10px] font-bold"
            :class="s.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-charcoal/5 text-charcoal/40'"
          >
            {{ s.isActive ? "فعال" : "غیرفعال" }}
          </span>
        </div>
        <h3 class="mt-4 font-bold text-charcoal">{{ s.name }}</h3>
        <p class="mt-1 flex items-center gap-1.5 text-xs font-semibold text-gold-600">
          <ShieldCheck class="h-3.5 w-3.5" />
          {{ s.role }}
        </p>
        <div class="mt-3 space-y-1.5 text-xs text-charcoal/55">
          <p class="flex items-center gap-2"><Phone class="h-3.5 w-3.5" /> {{ s.phone }}</p>
          <p class="flex items-center gap-2" dir="ltr"><Mail class="h-3.5 w-3.5 shrink-0" /> {{ s.email }}</p>
        </div>
        <div class="mt-4 flex flex-wrap gap-1.5 border-t border-charcoal/5 pt-4">
          <span v-for="perm in s.permissions.slice(0, 2)" :key="perm" class="rounded-full bg-burgundy-50 px-2.5 py-1 text-[10px] font-medium text-burgundy-700">
            {{ perm }}
          </span>
          <span v-if="s.permissions.length > 2" class="rounded-full bg-charcoal/5 px-2.5 py-1 text-[10px] text-charcoal/50">
            +{{ (s.permissions.length - 2).toLocaleString("fa-IR") }}
          </span>
        </div>
        <div class="mt-4 flex gap-2">
          <button @click="openEdit(s)" class="btn-ghost flex-1 px-3 py-2 text-xs">ویرایش</button>
          <button @click="toggleActive(s)" class="btn-ghost px-3 py-2 text-xs" :class="s.isActive ? 'text-red-500' : 'text-emerald-600'">
            {{ s.isActive ? "غیرفعال" : "فعال" }}
          </button>
          <button @click="target = s; deleteOpen = true" class="btn-ghost px-3 py-2 text-xs text-red-500">حذف</button>
        </div>
      </div>
    </div>

    <!-- Edit modal -->
    <AppModal :open="editOpen" :title="editing ? 'ویرایش کارمند' : 'ثبت کارمند جدید'" wide @close="editOpen = false">
      <form @submit.prevent="save" class="grid gap-5 sm:grid-cols-2">
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">نام *</label>
          <input v-model="form.name" class="input" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">نقش</label>
          <select v-model="form.role" class="input">
            <option v-for="r in ROLES" :key="r">{{ r }}</option>
          </select>
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">تلفن</label>
          <input v-model="form.phone" class="input" dir="ltr" />
        </div>
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-charcoal/70">ایمیل</label>
          <input v-model="form.email" type="email" class="input" dir="ltr" />
        </div>
        <div class="sm:col-span-2">
          <label class="mb-2 block text-xs font-semibold text-charcoal/70">دسترسی‌ها *</label>
          <div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <button
              v-for="p in ALL_PERMS"
              :key="p"
              type="button"
              @click="togglePerm(p)"
              class="rounded-xl border px-3 py-2.5 text-xs font-medium transition-all"
              :class="form.permissions.includes(p) ? 'border-burgundy-700 bg-burgundy-50 text-burgundy-700' : 'border-charcoal/10 text-charcoal/55 hover:border-burgundy-400'"
            >
              {{ p }}
            </button>
          </div>
        </div>
        <div class="flex gap-3 sm:col-span-2">
          <button type="submit" class="btn-primary flex-1">ذخیره</button>
          <button type="button" @click="editOpen = false" class="btn-ghost flex-1">انصراف</button>
        </div>
      </form>
    </AppModal>

    <ConfirmDialog
      :open="deleteOpen"
      title="حذف کارمند"
      :message="`آیا از حذف «${target?.name ?? ''}» مطمئن هستید؟`"
      @confirm="confirmDelete"
      @close="deleteOpen = false"
    />
  </div>
</template>
