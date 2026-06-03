<template>
  <div class="w-tabs" :class="tabsClasses">
    <div
      ref="barRef"
      class="w-tabs__bar"
      role="tablist"
      :aria-orientation="vertical ? 'vertical' : 'horizontal'"
      :aria-label="ariaLabel"
    >
      <button
        v-for="(tab, index) in tabs"
        :key="tab.id"
        :ref="(el) => setTabRef(el as HTMLElement, index)"
        :id="`tab-${tab.id}`"
        class="w-tabs__tab"
        :class="{
          'w-tabs__tab--active': tab.id === activeTab,
          'w-tabs__tab--disabled': tab.disabled,
        }"
        role="tab"
        :aria-selected="tab.id === activeTab"
        :aria-controls="`tabpanel-${tab.id}`"
        :tabindex="tab.id === activeTab ? 0 : -1"
        :disabled="tab.disabled"
        @click="selectTab(tab)"
        @keydown="handleKeydown"
      >
        {{ tab.label }}
      </button>
      <span
        class="w-tabs__indicator"
        :style="indicatorStyle"
        aria-hidden="true"
      />
    </div>
    <div class="w-tabs__panels">
      <div
        v-for="tab in tabs"
        :key="tab.id"
        v-show="tab.id === activeTab"
        :id="`tabpanel-${tab.id}`"
        class="w-tabs__panel"
        role="tabpanel"
        :aria-labelledby="`tab-${tab.id}`"
        :aria-hidden="tab.id !== activeTab"
        :tabindex="tab.id === activeTab ? 0 : -1"
      >
        <slot :name="tab.id" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, watch, onMounted, onUnmounted, nextTick } from 'vue';

export type TabsSize = 'small' | 'medium' | 'large';
export type TabsDistribution = 'start' | 'grow' | 'equal';

export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  modelValue?: string;
  size?: TabsSize;
  vertical?: boolean;
  distribution?: TabsDistribution;
  ariaLabel?: string;
}

const props = withDefaults(defineProps<TabsProps>(), {
  size: 'medium',
  vertical: false,
  distribution: 'start',
  ariaLabel: 'Tabs',
});

const emit = defineEmits<{
  'update:modelValue': [id: string];
  change: [id: string];
}>();

const activeTab = ref(props.modelValue || props.tabs[0]?.id || '');
const barRef = ref<HTMLElement | null>(null);
const tabRefs: HTMLElement[] = [];
let resizeObserver: ResizeObserver | null = null;

const setTabRef = (el: HTMLElement | null, index: number) => {
  if (el) tabRefs[index] = el;
};

watch(
  () => props.modelValue,
  (val) => {
    if (val !== undefined) activeTab.value = val;
  }
);

const tabsClasses = computed(() => [
  `w-tabs--${props.size}`,
  `w-tabs--${props.distribution}`,
  { 'w-tabs--vertical': props.vertical },
]);

// --- Indicator ---
const indicatorStyle = ref<Record<string, string>>({});
let hasAnimated = false;

const updateIndicator = () => {
  const activeIndex = props.tabs.findIndex((t) => t.id === activeTab.value);
  const el = tabRefs[activeIndex];
  if (!el) return;

  const transition = hasAnimated
    ? 'transform 0.2s ease, width 0.2s ease, height 0.2s ease'
    : 'none';

  if (props.vertical) {
    indicatorStyle.value = {
      height: `${Math.floor(el.getBoundingClientRect().height)}px`,
      width: '2px',
      transform: `translateY(${el.offsetTop}px)`,
      transition,
    };
  } else {
    indicatorStyle.value = {
      width: `${Math.floor(el.getBoundingClientRect().width)}px`,
      height: '2px',
      transform: `translateX(${el.offsetLeft}px)`,
      transition,
    };
  }

  hasAnimated = true;
};

// Watch everything that could change tab sizes
watch(activeTab, async () => {
  await nextTick();
  updateIndicator();
});

watch(
  [() => props.distribution, () => props.size, () => props.vertical],
  async () => {
    hasAnimated = false;
    await nextTick();
    updateIndicator();
  }
);

const selectTab = (tab: TabItem) => {
  if (tab.disabled) return;
  activeTab.value = tab.id;
  emit('update:modelValue', tab.id);
  emit('change', tab.id);
};

const handleKeydown = (event: KeyboardEvent) => {
  const enabledTabs = props.tabs.filter((t) => !t.disabled);
  const currentIndex = enabledTabs.findIndex((t) => t.id === activeTab.value);
  let nextIndex: number;

  const next = props.vertical ? 'ArrowDown' : 'ArrowRight';
  const prev = props.vertical ? 'ArrowUp' : 'ArrowLeft';

  switch (event.key) {
    case next:
      event.preventDefault();
      nextIndex = (currentIndex + 1) % enabledTabs.length;
      break;
    case prev:
      event.preventDefault();
      nextIndex = (currentIndex - 1 + enabledTabs.length) % enabledTabs.length;
      break;
    case 'Home':
      event.preventDefault();
      nextIndex = 0;
      break;
    case 'End':
      event.preventDefault();
      nextIndex = enabledTabs.length - 1;
      break;
    default:
      return;
  }

  const nextTab = enabledTabs[nextIndex];
  if (!nextTab) return;
  selectTab(nextTab);
  const tabIndex = props.tabs.findIndex((t) => t.id === nextTab.id);
  tabRefs[tabIndex]?.focus();
};

onMounted(() => {
  if (!activeTab.value && props.tabs.length) {
    const first = props.tabs.find((t) => !t.disabled);
    if (first) activeTab.value = first.id;
  }

  nextTick(() => updateIndicator());

  // Use ResizeObserver to recalculate indicator when bar resizes
  if (barRef.value && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => updateIndicator());
    resizeObserver.observe(barRef.value);
  }
});

onUnmounted(() => {
  resizeObserver?.disconnect();
});
</script>
