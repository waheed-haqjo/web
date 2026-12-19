<script setup lang="ts">
import { computed } from "vue";
import type { MonthlyPoint } from "@/types";

const props = defineProps<{
  data: MonthlyPoint[];
  height?: number;
}>();

const W = 600;
const H = 200;
const PAD = 10;

const points = computed(() => {
  const max = Math.max(...props.data.map((d) => d.value), 1);
  const step = (W - PAD * 2) / Math.max(props.data.length - 1, 1);
  return props.data.map((d, i) => ({
    x: PAD + i * step,
    y: H - PAD - (d.value / max) * (H - PAD * 2),
    ...d,
  }));
});

const path = computed(() =>
  points.value.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ")
);
const area = computed(
  () => `${path.value} L${points.value[points.value.length - 1]?.x ?? 0},${H} L${points.value[0]?.x ?? 0},${H} Z`
);
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" class="w-full" preserveAspectRatio="none" dir="ltr">
    <defs>
      <linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#681C35" stop-opacity="0.25" />
        <stop offset="100%" stop-color="#681C35" stop-opacity="0" />
      </linearGradient>
    </defs>
    <path :d="area" fill="url(#lineFill)" />
    <path :d="path" fill="none" stroke="#681C35" stroke-width="2.5" stroke-linecap="round" />
    <circle
      v-for="p in points"
      :key="p.label"
      :cx="p.x"
      :cy="p.y"
      r="4"
      fill="#B89B68"
      stroke="white"
      stroke-width="2"
    />
  </svg>
  <div class="mt-2 flex justify-between px-2" dir="rtl">
    <span v-for="d in data" :key="d.label" class="text-[11px] text-charcoal/50">
      {{ d.label }}
    </span>
  </div>
</template>
