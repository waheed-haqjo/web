import { defineStore } from "pinia";
import { ref } from "vue";

export type ToastType = "success" | "error" | "info";

export const useToastStore = defineStore("toast", () => {
  const message = ref("");
  const type = ref<ToastType>("success");
  let timer: ReturnType<typeof setTimeout> | undefined;

  function show(msg: string, t: ToastType = "success") {
    message.value = msg;
    type.value = t;
    clearTimeout(timer);
    timer = setTimeout(() => (message.value = ""), 3000);
  }

  return { message, type, show };
});
