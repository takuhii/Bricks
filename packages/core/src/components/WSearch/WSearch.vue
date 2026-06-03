<template>
  <div
    class="search"
    :class="{ 'search--open': isOpen, 'search--loading': loading }"
    role="search"
    :aria-label="ariaLabel"
  >
    <div class="search__head">
      <WIconButton
        v-if="showBack"
        icon="mdi:arrow-left"
        variant="ghost"
        :ariaLabel="backLabel"
        class="search__back"
        @click="handleBack"
      />

      <form
        class="search__form"
        :action="formAction"
        :method="formMethod"
        @submit.prevent="handleSubmit"
      >
        <div class="search__input-wrapper">
          <WIcons icon="mdi:magnify" size="small" class="search__icon" />
          <input
            ref="inputRef"
            v-model="query"
            type="text"
            :name="inputName"
            class="search__input"
            :placeholder="placeholder"
            :maxlength="maxLength"
            :aria-label="placeholder"
            autocomplete="off"
            spellcheck="false"
            dir="auto"
            @input="handleInput"
            @focus="handleFocus"
            @blur="handleBlur"
            @keydown.escape="handleEscape"
          />
          <WIconButton
            v-if="query.length > 0"
            icon="mdi:close"
            variant="ghost"
            size="small"
            ariaLabel="Clear search"
            class="search__clear"
            @click="handleClear"
          />
          <WIconButton
            icon="mdi:magnify"
            variant="primary"
            ariaLabel="Submit search"
            type="submit"
            class="search__submit"
          />
        </div>
      </form>
    </div>

    <div v-if="isOpen" class="search__content">
      <div v-if="loading" class="search__loading">
        <slot name="loading">
          <span class="search__spinner" />
        </slot>
      </div>

      <div v-else class="search__results">
        <slot name="results" :query="query" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';
import WIconButton from '../WIconButton/WIconButton.vue';
import WIcons from '../WIcons/WIcons.vue';

export interface SearchProps {
  modelValue?: string;
  placeholder?: string;
  maxLength?: number;
  loading?: boolean;
  showBack?: boolean;
  formAction?: string;
  formMethod?: string;
  inputName?: string;
  debounce?: number;
  ariaLabel?: string;
  backLabel?: string;
}

const props = withDefaults(defineProps<SearchProps>(), {
  modelValue: '',
  placeholder: 'Find products & inspiration',
  maxLength: 100,
  loading: false,
  showBack: false,
  formAction: '/search',
  formMethod: 'get',
  inputName: 'text',
  debounce: 300,
  ariaLabel: 'Site search',
  backLabel: 'Go back',
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  search: [query: string];
  input: [query: string];
  clear: [];
  back: [];
  focus: [];
  blur: [];
}>();

const query = ref(props.modelValue);
const isOpen = ref(false);
const inputRef = ref<HTMLInputElement | null>(null);

let debounceTimer: ReturnType<typeof setTimeout>;

watch(
  () => props.modelValue,
  (val) => {
    query.value = val;
  }
);

function handleInput() {
  emit('update:modelValue', query.value);

  if (typeof clearTimeout === 'function') clearTimeout(debounceTimer);

  if (query.value.length > 0) {
    isOpen.value = true;
    debounceTimer = setTimeout(() => {
      emit('input', query.value);
    }, props.debounce);
  } else {
    isOpen.value = false;
  }
}

function handleSubmit() {
  if (typeof clearTimeout === 'function') clearTimeout(debounceTimer);
  if (query.value.trim().length > 0) {
    emit('search', query.value.trim());
  }
}

function handleClear() {
  query.value = '';
  emit('update:modelValue', '');
  emit('clear');
  isOpen.value = false;
  inputRef.value?.focus();
}

function handleBack() {
  emit('back');
}

function handleFocus() {
  if (query.value.length > 0) {
    isOpen.value = true;
  }
  emit('focus');
}

function handleBlur() {
  emit('blur');
}

function handleEscape() {
  query.value = '';
  isOpen.value = false;
  inputRef.value?.blur();
}

function focus() {
  inputRef.value?.focus();
}

defineExpose({ focus });
</script>
