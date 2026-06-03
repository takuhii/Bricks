<template>
  <nav
    class="menu"
    :class="[`menu--${size}`, { 'menu--vertical': vertical }]"
    :aria-label="ariaLabel"
  >
    <ul class="menu__list">
      <template v-for="(item, index) in items" :key="index">
        <!-- Divider -->
        <li
          v-if="'type' in item && item.type === 'divider'"
          class="menu-divider"
        >
          <hr class="menu-divider__line" />
        </li>

        <!-- Group -->
        <li
          v-else-if="'type' in item && item.type === 'group'"
          class="menu-group"
        >
          <div v-if="item.title" class="menu-group__title">
            {{ item.title }}
          </div>
          <ul class="menu-group__list" :aria-label="item.title">
            <li
              v-for="(groupItem, groupIndex) in item.items"
              :key="groupIndex"
              class="menu-item"
            >
              <component
                :is="getItemTag(groupItem)"
                :href="groupItem.href"
                :to="groupItem.to"
                class="menu-item__link"
                :class="{ 'menu-item__link--selected': groupItem.selected }"
                :aria-current="groupItem.selected ? 'page' : undefined"
                @click="handleItemClick(groupItem, $event)"
              >
                <WIcons
                  v-if="groupItem.icon"
                  :icon="groupItem.icon!"
                  class="menu-item__icon"
                />
                <span class="menu-item__content">{{ groupItem.label }}</span>
              </component>
            </li>
          </ul>
        </li>

        <!-- Submenu -->
        <li
          v-else-if="'type' in item && item.type === 'submenu'"
          class="menu-sub"
        >
          <button
            type="button"
            class="menu-sub__trigger"
            :class="{
              'menu-sub__trigger--expanded': expandedItems.includes(index),
            }"
            :aria-expanded="expandedItems.includes(index)"
            @click="toggleSubmenu(index)"
          >
            <WIcons
              v-if="item.icon"
              :icon="item.icon!"
              class="menu-sub__icon"
            />
            <span class="menu-sub__title">{{ item.title }}</span>
            <WIcons
              :icon="
                expandedItems.includes(index)
                  ? 'mdi:chevron-up'
                  : 'mdi:chevron-down'
              "
              class="menu-sub__chevron"
            />
          </button>
          <ul v-show="expandedItems.includes(index)" class="menu-sub__menu">
            <li
              v-for="(subItem, subIndex) in item.items"
              :key="subIndex"
              class="menu-item"
            >
              <component
                :is="getItemTag(subItem)"
                :href="subItem.href"
                :to="subItem.to"
                class="menu-item__link"
                :class="{ 'menu-item__link--selected': subItem.selected }"
                :aria-current="subItem.selected ? 'page' : undefined"
                @click="handleItemClick(subItem, $event)"
              >
                <WIcons
                  v-if="subItem.icon"
                  :icon="subItem.icon!"
                  class="menu-item__icon"
                />
                <span class="menu-item__content">{{ subItem.label }}</span>
              </component>
            </li>
          </ul>
        </li>

        <!-- Regular item -->
        <li v-else class="menu-item">
          <component
            :is="getItemTag(item as MenuItem)"
            :href="(item as MenuItem).href"
            :to="(item as MenuItem).to"
            class="menu-item__link"
            :class="{
              'menu-item__link--selected': (item as MenuItem).selected,
            }"
            :aria-current="(item as MenuItem).selected ? 'page' : undefined"
            @click="handleItemClick(item as MenuItem, $event)"
          >
            <WIcons
              v-if="(item as MenuItem).icon"
              :icon="(item as MenuItem).icon!"
              class="menu-item__icon"
            />
            <span class="menu-item__content">{{
              (item as MenuItem).label
            }}</span>
          </component>
        </li>
      </template>
    </ul>
  </nav>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import WIcons from '../WIcons/WIcons.vue';

export type MenuSize = 'small' | 'medium' | 'large';

interface MenuItem {
  label: string;
  href?: string;
  to?: string | object;
  icon?: string;
  selected?: boolean;
  data?: Record<string, unknown>;
}

interface MenuGroup {
  type: 'group';
  title?: string;
  items: MenuItem[];
}

interface MenuSubmenu {
  type: 'submenu';
  title: string;
  icon?: string;
  items: MenuItem[];
}

interface MenuDivider {
  type: 'divider';
}

type MenuItemType = MenuItem | MenuGroup | MenuSubmenu | MenuDivider;

interface Props {
  items: MenuItemType[];
  vertical?: boolean;
  size?: MenuSize;
  ariaLabel?: string;
}

withDefaults(defineProps<Props>(), {
  vertical: false,
  size: 'medium',
});

const emit = defineEmits<{
  click: [item: MenuItem, event: MouseEvent];
}>();

const expandedItems = ref<number[]>([]);

const getItemTag = (item: MenuItem) => {
  if (item.to) return 'router-link';
  if (item.href) return 'a';
  return 'button';
};

const handleItemClick = (item: MenuItem, event: MouseEvent) => {
  emit('click', item, event);
};

const toggleSubmenu = (index: number) => {
  const idx = expandedItems.value.indexOf(index);
  if (idx >= 0) {
    expandedItems.value.splice(idx, 1);
  } else {
    expandedItems.value.push(index);
  }
};
</script>
