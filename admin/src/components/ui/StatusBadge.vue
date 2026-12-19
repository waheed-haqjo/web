<script setup lang="ts">
import { CheckCircle2, XCircle, Clock, Ban } from "lucide-vue-next";
import type { AppointmentStatus } from "@/types";

const props = defineProps<{ status: AppointmentStatus }>();

const MAP: Record<AppointmentStatus, { label: string; cls: string }> = {
  pending: { label: "در انتظار", cls: "bg-amber-50 text-amber-600" },
  confirmed: { label: "تأیید شده", cls: "bg-sky-50 text-sky-600" },
  completed: { label: "انجام شده", cls: "bg-emerald-50 text-emerald-600" },
  cancelled: { label: "لغو شده", cls: "bg-red-50 text-red-500" },
};

const ICONS: Record<AppointmentStatus, unknown> = {
  pending: Clock,
  confirmed: CheckCircle2,
  completed: CheckCircle2,
  cancelled: Ban,
};
</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
    :class="MAP[props.status].cls"
  >
    <component :is="ICONS[props.status]" class="h-3.5 w-3.5" />
    {{ MAP[props.status].label }}
  </span>
</template>
