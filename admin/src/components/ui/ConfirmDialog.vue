<script setup lang="ts">
import { AlertTriangle } from "lucide-vue-next";

defineProps<{
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
}>();
const emit = defineEmits<{
  (e: "confirm"): void;
  (e: "close"): void;
}>();
</script>

<template>
  <AppModal :open="open" :title="title" @close="emit('close')">
    <div class="text-center">
      <span class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-red-50 text-red-500">
        <AlertTriangle class="h-8 w-8" />
      </span>
      <p class="mt-5 text-sm leading-7 text-charcoal/70">{{ message }}</p>
      <div class="mt-8 flex justify-center gap-3">
        <button @click="emit('close')" class="btn-ghost">انصراف</button>
        <button
          @click="emit('confirm')"
          class="inline-flex items-center rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
        >
          {{ confirmLabel ?? "حذف" }}
        </button>
      </div>
    </div>
  </AppModal>
</template>

<script lang="ts">
import AppModal from "./AppModal.vue";
export default { components: { AppModal } };
</script>
