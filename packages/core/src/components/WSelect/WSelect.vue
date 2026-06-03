<template>
  <div class="w-select" :class="selectClasses" ref="selectRef">
    <button
      type="button"
      class="w-select__button"
      :class="buttonClasses"
      :disabled="disabled"
      :aria-expanded="isOpen"
      :aria-haspopup="'listbox'"
      :aria-labelledby="labelId"
      @click="toggleDropdown"
      @keydown="handleKeydown"
      @blur="handleBlur"
      @focus="handleFocus"
    >
      <span class="w-select__value">
        {{ displayValue || placeholder }}
      </span>
      <WIcons
        :icon="isOpen ? 'mdi:chevron-up' : 'mdi:chevron-down'"
        class="w-select__icon"
      />
    </button>

    <Teleport to="body" :disabled="!teleport">
      <div
        v-if="isOpen"
        class="w-select__panel"
        :class="panelClasses"
        :style="panelStyles"
        ref="panelRef"
        :aria-labelledby="labelId"
      >
        <div
          v-for="(option, index) in options"
          :key="option.value"
          class="w-select__option"
          :class="getOptionClasses(option, index)"
          :aria-selected="option.value === modelValue"
          @click="selectOption(option)"
          @mouseenter="highlightedIndex = index"
        >
          {{ option.label }}
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, nextTick, onMounted, onUnmounted } from 'vue';
import WIcons from '../WIcons/WIcons.vue';

export type SelectSize = 'small' | 'medium' | 'large';
export type SelectState = 'default' | 'valid' | 'invalid';

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  /**
   * v-model binding
   */
  modelValue?: string | number;

  /**
   * Select options
   */
  options: SelectOption[];

  /**
   * Placeholder text
   */
  placeholder?: string;

  /**
   * Disabled state
   */
  disabled?: boolean;

  /**
   * Size variant
   */
  size?: SelectSize;

  /**
   * Validation state
   */
  state?: SelectState;

  /**
   * Label ID for accessibility
   */
  labelId?: string;

  /**
   * Enable teleport to body (disable for testing)
   */
  teleport?: boolean;
}

const props = withDefaults(defineProps<SelectProps>(), {
  placeholder: 'Select an option',
  size: 'medium',
  state: 'default',
  teleport: true,
});

const emit = defineEmits<{
  'update:modelValue': [value: string | number];
  change: [event: { value: string | number; option: SelectOption }];
  open: [];
  close: [];
}>();

const selectRef = ref<HTMLDivElement>();
const panelRef = ref<HTMLDivElement>();
const isOpen = ref(false);
const highlightedIndex = ref(-1);
const isFocused = ref(false);

const selectedOption = computed(() =>
  props.options.find((option) => option.value === props.modelValue)
);

const displayValue = computed(() => selectedOption.value?.label || '');

const selectClasses = computed(() => [
  `w-select--${props.size}`,
  `w-select--${props.state}`,
  {
    'w-select--disabled': props.disabled,
    'w-select--focused': isFocused.value,
    'w-select--open': isOpen.value,
  },
]);

const buttonClasses = computed(() => [
  `w-select__button--${props.size}`,
  `w-select__button--${props.state}`,
  {
    'w-select__button--disabled': props.disabled,
    'w-select__button--open': isOpen.value,
  },
]);

const panelClasses = computed(() => [`w-select__panel--${props.size}`]);

const panelStyles = ref({});

const getOptionClasses = (option: SelectOption, index: number) => [
  'w-select__option',
  {
    'w-select__option--selected': option.value === props.modelValue,
    'w-select__option--highlighted': index === highlightedIndex.value,
    'w-select__option--disabled': option.disabled,
  },
];

const toggleDropdown = () => {
  if (props.disabled) return;

  if (isOpen.value) {
    closeDropdown();
  } else {
    openDropdown();
  }
};

const openDropdown = async () => {
  if (props.disabled) return;

  isOpen.value = true;
  emit('open');

  await nextTick();
  updatePanelPosition();

  // Highlight selected option or first option
  const selectedIndex = props.options.findIndex(
    (option) => option.value === props.modelValue
  );
  highlightedIndex.value = selectedIndex >= 0 ? selectedIndex : 0;
};

const closeDropdown = () => {
  isOpen.value = false;
  highlightedIndex.value = -1;
  emit('close');
};

const selectOption = (option: SelectOption) => {
  if (option.disabled) return;

  emit('update:modelValue', option.value);
  emit('change', { value: option.value, option });
  closeDropdown();
};

const updatePanelPosition = () => {
  if (!selectRef.value || !panelRef.value) return;

  const selectRect = selectRef.value.getBoundingClientRect();
  const panelHeight = panelRef.value.offsetHeight;
  const viewportHeight = window.innerHeight;

  // Position below by default
  let top = selectRect.bottom + window.scrollY;
  let left = selectRect.left + window.scrollX;

  // If panel would go below viewport, position above
  if (selectRect.bottom + panelHeight > viewportHeight) {
    top = selectRect.top + window.scrollY - panelHeight;
  }

  panelStyles.value = {
    position: 'absolute',
    top: `${top}px`,
    left: `${left}px`,
    width: `${selectRect.width}px`,
    zIndex: 1000,
  };
};

const handleKeydown = (event: KeyboardEvent) => {
  if (props.disabled) return;

  switch (event.key) {
    case 'Enter':
    case ' ':
      event.preventDefault();
      if (isOpen.value && highlightedIndex.value >= 0) {
        const option = props.options[highlightedIndex.value];
        if (option) selectOption(option);
      } else {
        toggleDropdown();
      }
      break;
    case 'Escape':
      event.preventDefault();
      closeDropdown();
      break;
    case 'ArrowDown':
      event.preventDefault();
      if (!isOpen.value) {
        openDropdown();
      } else {
        highlightedIndex.value = Math.min(
          highlightedIndex.value + 1,
          props.options.length - 1
        );
      }
      break;
    case 'ArrowUp':
      event.preventDefault();
      if (isOpen.value) {
        highlightedIndex.value = Math.max(highlightedIndex.value - 1, 0);
      }
      break;
  }
};

const handleFocus = () => {
  isFocused.value = true;
};

const handleBlur = () => {
  isFocused.value = false;
  // Close dropdown after a short delay to allow option clicks
  setTimeout(() => {
    closeDropdown();
  }, 150);
};

const handleClickOutside = (event: MouseEvent) => {
  if (
    selectRef.value &&
    !selectRef.value.contains(event.target as Node) &&
    panelRef.value &&
    !panelRef.value.contains(event.target as Node)
  ) {
    closeDropdown();
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
  window.addEventListener('scroll', updatePanelPosition);
  window.addEventListener('resize', updatePanelPosition);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
  window.removeEventListener('scroll', updatePanelPosition);
  window.removeEventListener('resize', updatePanelPosition);
});
</script>
