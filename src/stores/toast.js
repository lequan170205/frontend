// stores/toast.js
import { defineStore } from "pinia";
import { ref } from "vue";

export const useToastStore = defineStore("toast", () => {
  // Toast state
  const message = ref("");
  const type = ref("success"); // 'success' | 'error' | 'warning' | 'info'
  const visible = ref(false);
  const duration = ref(3000);
  let timeoutId = null;

  const showToast = (msg, toastType = "success", time = 3000) => {
    message.value = msg;
    type.value = toastType;
    duration.value = time;
    visible.value = true;

    // Clear previous timeout nếu có
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      visible.value = false;
      timeoutId = null;
    }, duration.value);
  };

  const hideToast = () => {
    visible.value = false;
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  };

  // Loading state
  const loading = ref(false);
  const showLoading = () => (loading.value = true);
  const hideLoading = () => (loading.value = false);

  return {
    message,
    type,
    visible,
    duration,
    showToast,
    hideToast,
    loading,
    showLoading,
    hideLoading,
  };
});
