<template>
  <nav class="mega-nav" :aria-label="ariaLabel">
    <!-- Mobile hamburger -->
    <button
      class="mega-nav__hamburger"
      :aria-expanded="mobileOpen"
      aria-label="Toggle navigation menu"
      @click="mobileOpen = !mobileOpen"
    >
      <WIcons :icon="mobileOpen ? 'mdi:close' : 'mdi:menu'" size="medium" />
    </button>

    <!-- Desktop bar -->
    <ul class="mega-nav__bar">
      <li
        v-for="(item, index) in items"
        :key="index"
        class="mega-nav__item"
        :class="{ 'mega-nav__item--active': activeIndex === index }"
        @mouseenter="openPanel(index)"
        @mouseleave="closePanel"
      >
        <component
          :is="item.href ? 'a' : 'button'"
          :href="item.href"
          class="mega-nav__trigger"
          :aria-expanded="item.children ? activeIndex === index : undefined"
          :aria-haspopup="item.children ? 'true' : undefined"
          @click="handleTriggerClick(item, index, $event)"
          @keydown="handleKeydown(index, $event)"
        >
          <WIcons v-if="item.icon" :icon="item.icon" size="small" />
          {{ item.label }}
        </component>

        <!-- Mega panel -->
        <div
          v-if="item.children"
          v-show="activeIndex === index"
          class="mega-nav__panel"
          @mouseenter="cancelClose"
          @mouseleave="closePanel"
        >
          <div class="mega-nav__panel-inner">
            <div class="mega-nav__columns">
              <div
                v-for="(group, gIndex) in item.children"
                :key="gIndex"
                class="mega-nav__column"
              >
                <component
                  :is="group.href ? 'a' : 'span'"
                  :href="group.href"
                  class="mega-nav__column-title"
                  @click="
                    group.href ? handleLinkClick(group, $event) : undefined
                  "
                >
                  {{ group.label }}
                </component>
                <ul v-if="group.links" class="mega-nav__links">
                  <li v-for="(link, lIndex) in group.links" :key="lIndex">
                    <a
                      :href="link.href"
                      class="mega-nav__link"
                      @click="handleLinkClick(link, $event)"
                    >
                      {{ link.label }}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div v-if="item.featured" class="mega-nav__featured">
              <img
                v-if="item.featured.image"
                :src="item.featured.image"
                alt=""
                class="mega-nav__featured-image"
                loading="lazy"
                role="presentation"
              />
              <a
                v-if="item.featured.href"
                :href="item.featured.href"
                class="mega-nav__featured-link"
                @click="handleLinkClick(item.featured, $event)"
              >
                {{ item.featured.label || 'Shop now' }}
              </a>
            </div>
          </div>
        </div>
      </li>
    </ul>

    <!-- Mobile drawer -->
    <div
      v-if="mobileOpen"
      class="mega-nav__overlay"
      @click="mobileOpen = false"
    />
    <div
      class="mega-nav__mobile"
      :class="{ 'mega-nav__mobile--open': mobileOpen }"
    >
      <ul class="mega-nav__mobile-list">
        <li
          v-for="(item, index) in items"
          :key="index"
          class="mega-nav__mobile-item"
        >
          <button
            v-if="item.children"
            class="mega-nav__mobile-trigger"
            :aria-expanded="mobileExpanded === index"
            @click="toggleMobile(index)"
          >
            <WIcons v-if="item.icon" :icon="item.icon" size="small" />
            <span>{{ item.label }}</span>
            <WIcons
              :icon="
                mobileExpanded === index ? 'mdi:chevron-up' : 'mdi:chevron-down'
              "
              size="small"
              class="mega-nav__mobile-chevron"
            />
          </button>
          <a
            v-else
            :href="item.href"
            class="mega-nav__mobile-trigger"
            @click="handleMobileLink(item, $event)"
          >
            <WIcons v-if="item.icon" :icon="item.icon" size="small" />
            <span>{{ item.label }}</span>
          </a>

          <div
            v-if="item.children && mobileExpanded === index"
            class="mega-nav__mobile-panel"
          >
            <div
              v-for="(group, gIndex) in item.children"
              :key="gIndex"
              class="mega-nav__mobile-group"
            >
              <a
                v-if="group.href"
                :href="group.href"
                class="mega-nav__mobile-group-title mega-nav__mobile-group-title--link"
                @click="handleMobileLink(group, $event)"
              >
                {{ group.label }}
              </a>
              <span v-else class="mega-nav__mobile-group-title">{{
                group.label
              }}</span>
              <ul v-if="group.links" class="mega-nav__mobile-links">
                <li v-for="(link, lIndex) in group.links" :key="lIndex">
                  <a
                    :href="link.href"
                    class="mega-nav__mobile-link"
                    @click="handleMobileLink(link, $event)"
                  >
                    {{ link.label }}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import WIcons from '../WIcons/WIcons.vue';

export interface MegaNavLink {
  label: string;
  href?: string;
  imageAlt?: string;
  image?: string;
}

export interface MegaNavGroup {
  label: string;
  href?: string;
  links?: MegaNavLink[];
}

export interface MegaNavFeatured {
  label?: string;
  href?: string;
  image?: string;
}

export interface MegaNavItem {
  label: string;
  href?: string;
  icon?: string;
  children?: MegaNavGroup[];
  featured?: MegaNavFeatured;
}

export interface MegaNavProps {
  items: MegaNavItem[];
  ariaLabel?: string;
}

const props = withDefaults(defineProps<MegaNavProps>(), {
  ariaLabel: 'Main navigation',
});

const emit = defineEmits<{
  navigate: [
    link: MegaNavLink | MegaNavGroup | MegaNavItem | MegaNavFeatured,
    event: MouseEvent,
  ];
}>();

const activeIndex = ref<number | null>(null);
const mobileOpen = ref(false);
const mobileExpanded = ref<number | null>(null);
let closeTimeout: ReturnType<typeof setTimeout>;

function openPanel(index: number) {
  if (typeof clearTimeout === 'function') clearTimeout(closeTimeout);
  activeIndex.value = index;
}

function closePanel() {
  closeTimeout = setTimeout(() => {
    activeIndex.value = null;
  }, 150);
}

function cancelClose() {
  if (typeof clearTimeout === 'function') clearTimeout(closeTimeout);
}

function handleTriggerClick(
  item: MegaNavItem,
  index: number,
  event: MouseEvent
) {
  if (item.children) {
    event.preventDefault();
    activeIndex.value = activeIndex.value === index ? null : index;
  } else {
    emit('navigate', item, event);
  }
}

function handleLinkClick(
  link: MegaNavLink | MegaNavGroup | MegaNavFeatured,
  event: MouseEvent
) {
  emit('navigate', link, event);
  activeIndex.value = null;
}

function handleMobileLink(
  link: MegaNavLink | MegaNavGroup | MegaNavItem,
  event: MouseEvent
) {
  emit('navigate', link, event);
  mobileOpen.value = false;
  mobileExpanded.value = null;
}

function toggleMobile(index: number) {
  mobileExpanded.value = mobileExpanded.value === index ? null : index;
}

function handleKeydown(index: number, event: KeyboardEvent) {
  const len = props.items.length;
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    const next = (index + 1) % len;
    openPanel(next);
    focusTrigger(next);
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    const prev = (index - 1 + len) % len;
    openPanel(prev);
    focusTrigger(prev);
  } else if (event.key === 'Escape') {
    activeIndex.value = null;
  }
}

function focusTrigger(index: number) {
  const triggers = document.querySelectorAll('.mega-nav__trigger');
  (triggers[index] as HTMLElement)?.focus();
}
</script>
