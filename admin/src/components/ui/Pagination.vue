<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  page: number;
  totalPages: number;
}>();
const emit = defineEmits<{ (e: "update:page", v: number): void }>();

const pages = computed(() => {
  const arr: number[] = [];
  const start = Math.max(1, props.page - 2);
  const end = Math.min(props.totalPages, start + 4);
  for (let i = start; i <= end; i++) arr.push(i);
  return arr;
});
</script>

<template>
  <div v-if="totalPages > 1" class="flex items-center justify-between border-t border-charcoal/5 px-6 py-4">
    <p class="text-xs text-charcoal/50">
      صفحه {{ (page).toLocaleString("fa-IR") }} از {{ totalPages.toLocaleString("fa-IR") }}
    </p>
    <div class="flex items-center gap-1.5">
      <button
        v-for="p in pages"
        :key="p"
        @click="emit('update:page', p)"
        class="h-9 w-9 rounded-lg text-sm font-semibold transition-all"
        :class="p === page ? 'bg-burgundy-700 text-white' : 'text-charcoal/60 hover:bg-charcoal/5'"
      >
        {{ p.toLocaleString("fa-IR") }}
      </button>
    </div>
  </div>
</template>
