<template>
  <header class="header">
    <!-- Top toolbar (optional) -->
    <WToolbar
      v-if="toolbarItems && toolbarItems.length > 0"
      :items="toolbarItems"
      :variant="toolbarVariant"
    >
      <template v-if="$slots.utility" #start>
        <slot name="utility" />
      </template>
    </WToolbar>

    <!-- Blue bar: logo + search + actions -->
    <div class="header__bar">
      <div class="header__bar-inner">
        <component
          :is="logoHref ? 'a' : 'span'"
          :href="logoHref"
          class="header__logo"
          :aria-label="logoHref ? 'Home' : undefined"
        >
          <slot name="logo">
            <WLogo :size="logoSize" variant="default" />
          </slot>
        </component>

        <div class="header__search">
          <WSearch
            :modelValue="searchQuery"
            :placeholder="searchPlaceholder"
            @update:modelValue="$emit('update:searchQuery', $event)"
            @search="$emit('search', $event)"
            @input="$emit('searchInput', $event)"
            @clear="$emit('searchClear')"
          />
        </div>

        <div class="header__actions">
          <slot name="actions">
            <WIconLink
              v-for="(action, index) in actions"
              :key="index"
              :icon="action.icon"
              :label="action.label"
              :href="action.href"
              :to="action.to"
              icon-position="top"
              size="medium"
            />
          </slot>
        </div>
      </div>
    </div>

    <!-- Mega nav -->
    <WMegaNav
      v-if="navItems && navItems.length > 0"
      :items="navItems"
      :aria-label="navAriaLabel"
      @navigate="$emit('navigate', $event)"
    />

    <!-- USP bar (optional) -->
    <WUSPBar
      v-if="uspItems && uspItems.length > 0"
      :items="uspItems"
      variant="compact"
    >
      <template v-if="$slots.usp" #default>
        <slot name="usp" />
      </template>
    </WUSPBar>
  </header>
</template>

<script lang="ts" setup>
import WIconLink from '../WIconLink/WIconLink.vue';
import WLogo from '../WLogo/WLogo.vue';
import WMegaNav from '../WMegaNav/WMegaNav.vue';
import WSearch from '../WSearch/WSearch.vue';
import WToolbar from '../WToolbar/WToolbar.vue';
import WUSPBar from '../WUSPBar/WUSPBar.vue';
import type { LogoSize } from '../WLogo/WLogo.vue';
import type {
  MegaNavItem,
  MegaNavLink,
  MegaNavGroup,
  MegaNavFeatured,
} from '../WMegaNav/WMegaNav.vue';
import type { ToolbarItem, ToolbarVariant } from '../WToolbar/WToolbar.vue';
import type { USPBarItem } from '../WUSPBar/WUSPBar.vue';

export interface HeaderAction {
  icon: string;
  label: string;
  href?: string;
  to?: string | object;
}

export interface HeaderProps {
  logoHref?: string;
  logoSize?: LogoSize;
  searchQuery?: string;
  searchPlaceholder?: string;
  navItems?: MegaNavItem[];
  navAriaLabel?: string;
  actions?: HeaderAction[];
  toolbarItems?: ToolbarItem[];
  toolbarVariant?: ToolbarVariant;
  uspItems?: USPBarItem[];
}

withDefaults(defineProps<HeaderProps>(), {
  logoHref: '/',
  logoSize: 'xxlarge',
  searchQuery: '',
  searchPlaceholder: 'Find products & inspiration',
  navItems: () => [],
  navAriaLabel: 'Main navigation',
  actions: () => [],
  toolbarItems: () => [],
  toolbarVariant: 'light',
  uspItems: () => [],
});

defineEmits<{
  'update:searchQuery': [value: string];
  search: [query: string];
  searchInput: [query: string];
  searchClear: [];
  navigate: [
    link: MegaNavLink | MegaNavGroup | MegaNavItem | MegaNavFeatured,
    event?: MouseEvent,
  ];
}>();
</script>
