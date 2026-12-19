<script setup lang="ts">
defineProps<{
  title: string;
  value: string;
  change?: string;
  changeUp?: boolean;
  icon: unknown;
  accent?: string;
}>();
</script>

<template>
  <div class="card group p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-burgundy-900/10">
    <div class="flex items-center justify-between">
      <span
        class="grid h-12 w-12 place-items-center rounded-2xl transition-all duration-300"
        :class="accent ?? 'bg-burgundy-50 text-burgundy-700'"
      >
        <component :is="icon" class="h-6 w-6" />
      </span>
      <span
        v-if="change"
        class="rounded-full px-2.5 py-1 text-xs font-semibold"
        :class="changeUp ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'"
      >
        {{ change }}
      </span>
    </div>
    <p class="mt-5 text-2xl font-extrabold text-charcoal" dir="ltr">{{ value }}</p>
    <p class="mt-1 text-sm text-charcoal/55">{{ title }}</p>
  </div>
</template>
