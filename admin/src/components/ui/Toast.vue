<script setup lang="ts">
import { CheckCircle2, XCircle, Info } from "lucide-vue-next";

export type ToastType = "success" | "error" | "info";

const props = defineProps<{
  message: string;
  type: ToastType;
}>();

const STYLES: Record<ToastType, { cls: string; Icon: unknown }> = {
  success: { cls: "border-emerald-200 bg-emerald-50 text-emerald-700", Icon: CheckCircle2 },
  error: { cls: "border-red-200 bg-red-50 text-red-600", Icon: XCircle },
  info: { cls: "border-sky-200 bg-sky-50 text-sky-600", Icon: Info },
};
</script>

<template>
  <Teleport to="body">
    <Transition name="toast">
      <div
        v-if="message"
        class="fixed bottom-6 right-1/2 translate-x-1/2 z-[200] flex items-center gap-2.5 rounded-2xl border px-5 py-3.5 shadow-xl"
        :class="STYLES[type].cls"
      >
        <component :is="STYLES[type].Icon" class="h-5 w-5 shrink-0" />
        <p class="text-sm font-semibold">{{ message }}</p>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(50%, 16px);
}
</style>
