import { ref } from 'vue';

interface Toast {
  id: number;
  message: string;
  variant: 'success' | 'error';
}

const toasts = ref<Toast[]>([]);
let nextId = 0;

export function useToast() {
  function addToast(message: string, variant: 'success' | 'error' = 'success') {
    const id = nextId++;
    toasts.value.push({ id, message, variant });
    // Auto-remove after 5 seconds
    setTimeout(() => removeToast(id), 5000);
  }

  function removeToast(id: number) {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  }

  return { toasts, addToast, removeToast };
}
