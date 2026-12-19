<script setup lang="ts">
import { X } from "lucide-vue-next";
import { watch } from "vue";

const props = defineProps<{
  open: boolean;
  title: string;
  wide?: boolean;
}>();
const emit = defineEmits<{ (e: "close"): void }>();

watch(
  () => props.open,
  (v) => {
    document.body.style.overflow = v ? "hidden" : "";
  }
);
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-[100] flex items-center justify-center p-4"
      >
        <div class="absolute inset-0 bg-burgundy-900/50 backdrop-blur-sm" @click="emit('close')" />
        <div
          class="relative w-full bg-white rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto"
          :class="wide ? 'max-w-3xl' : 'max-w-lg'"
        >
          <div class="sticky top-0 flex items-center justify-between border-b border-charcoal/5 bg-white px-7 py-5">
            <h3 class="text-lg font-bold text-charcoal">{{ title }}</h3>
            <button
              @click="emit('close')"
              class="grid h-9 w-9 place-items-center rounded-full text-charcoal/50 transition-colors hover:bg-charcoal/5 hover:text-charcoal"
              aria-label="بستن"
            >
              <X class="h-5 w-5" />
            </button>
          </div>
          <div class="p-7">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}
.modal-enter-active > div:last-child,
.modal-leave-active > div:last-child {
  transition: transform 0.25s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from > div:last-child,
.modal-leave-to > div:last-child {
  transform: translateY(24px) scale(0.97);
}
</style>
