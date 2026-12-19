<script setup lang="ts">
import { computed } from "vue";
import type { MonthlyPoint } from "@/types";

const props = defineProps<{
  data: MonthlyPoint[];
  suffix?: string;
  barClass?: string;
}>();

const max = computed(() => Math.max(...props.data.map((d) => d.value), 1));
</script>

<template>
  <div class="flex h-52 items-end gap-3" dir="ltr">
    <div v-for="d in data" :key="d.label" class="group flex flex-1 flex-col items-center gap-2">
      <span class="text-[10px] font-semibold text-charcoal/0 transition-all group-hover:text-charcoal/70" dir="rtl">
        {{ d.value.toLocaleString("fa-IR") }}{{ suffix }}
      </span>
      <div
        class="w-full rounded-t-lg transition-all duration-500 group-hover:opacity-80"
        :class="barClass ?? 'bg-gradient-to-t from-burgundy-700 to-burgundy-400'"
        :style="{ height: `${(d.value / max) * 100}%`, minHeight: '6px' }"
      />
      <span class="text-[11px] text-charcoal/50">{{ d.label }}</span>
    </div>
  </div>
</template>
