<script setup lang="ts">
const props = defineProps<{
  items: { label: string; value: string }[];
  modelValue: string;
}>();
const emit = defineEmits<{ (e: "update:modelValue", v: string): void }>();
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <button
      v-for="t in items"
      :key="t.value"
      @click="emit('update:modelValue', t.value)"
      class="rounded-full px-4 py-2 text-xs font-semibold transition-all"
      :class="
        modelValue === t.value
          ? 'bg-burgundy-700 text-white shadow-md shadow-burgundy-700/20'
          : 'bg-white text-charcoal/60 border border-charcoal/10 hover:border-burgundy-400 hover:text-burgundy-700'
      "
    >
      {{ t.label }}
    </button>
  </div>
</template>
