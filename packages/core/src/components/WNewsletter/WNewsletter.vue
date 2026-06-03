<template>
  <div class="newsletter">
    <div class="newsletter__inner">
      <form class="search__form" @submit.prevent="handleSubmit">
        <div class="search__input-wrapper">
          <WIcons icon="mdi:email-outline" size="small" class="search__icon" />
          <input
            ref="inputRef"
            v-model="email"
            type="email"
            class="search__input"
            :placeholder="placeholder"
            maxlength="100"
            :aria-label="placeholder"
            autocomplete="email"
            required
          />
          <WIconButton
            v-if="email.length > 0"
            icon="mdi:close"
            variant="ghost"
            size="small"
            ariaLabel="Clear"
            class="search__clear"
            @click="handleClear"
          />
          <WIconButton
            icon="mdi:arrow-right"
            variant="primary"
            ariaLabel="Subscribe"
            type="submit"
            class="search__submit"
            :loading="loading"
          />
        </div>
      </form>

      <p v-if="error" class="newsletter__error">
        <WIcons icon="mdi:close-circle" size="small" />
        {{ errorMessage }}
      </p>
    </div>

    <WModal v-model:open="showSuccess" :title="successTitle" size="small">
      <div class="newsletter__success">
        <WIcons
          icon="mdi:check-circle"
          size="large"
          class="newsletter__success-icon"
        />
        <p>{{ successMessage }}</p>
      </div>
    </WModal>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';
import WIconButton from '../WIconButton/WIconButton.vue';
import WIcons from '../WIcons/WIcons.vue';
import WModal from '../WModal/WModal.vue';

export interface NewsletterProps {
  modelValue?: string;
  placeholder?: string;
  loading?: boolean;
  successTitle?: string;
  successMessage?: string;
  errorMessage?: string;
}

const props = withDefaults(defineProps<NewsletterProps>(), {
  modelValue: '',
  placeholder: 'Newsletter sign-up',
  loading: false,
  successTitle: 'Thank you!',
  successMessage:
    'Thank you for signing up for emails. Keep an eye on your inbox for the latest offers and inspiration.',
  errorMessage: 'Please enter a valid email address',
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  subscribe: [email: string];
}>();

const email = ref(props.modelValue);
const error = ref(false);
const showSuccess = ref(false);
const inputRef = ref<HTMLInputElement | null>(null);

watch(
  () => props.modelValue,
  (val) => {
    email.value = val;
  }
);

watch(email, (val) => {
  emit('update:modelValue', val);
  if (error.value) error.value = false;
});

function handleSubmit() {
  if (!inputRef.value?.checkValidity()) {
    error.value = true;
    return;
  }
  error.value = false;
  emit('subscribe', email.value.trim());
}

function handleClear() {
  email.value = '';
  error.value = false;
  emit('update:modelValue', '');
  inputRef.value?.focus();
}

function showSuccessModal() {
  showSuccess.value = true;
  email.value = '';
  emit('update:modelValue', '');
}

defineExpose({ showSuccessModal });
</script>
