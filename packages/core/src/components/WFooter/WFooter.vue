<template>
  <footer class="footer" :aria-label="ariaLabel">
    <!-- Link columns / mobile accordions -->
    <div class="footer__columns">
      <div
        v-for="(column, index) in columns"
        :key="index"
        class="footer__column"
      >
        <!-- Desktop: heading + links -->
        <h3 class="footer__heading footer__heading--desktop">
          {{ column.title }}
        </h3>
        <ul class="footer__links footer__links--desktop">
          <li v-for="(link, lIndex) in column.links" :key="lIndex">
            <a
              :href="link.href"
              class="footer__link"
              @click="handleLinkClick(link, $event)"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>

        <!-- Mobile: accordion -->
        <button
          class="footer__heading footer__heading--mobile"
          :aria-expanded="expandedIndex === index"
          @click="toggleColumn(index)"
        >
          {{ column.title }}
          <WIcons
            :icon="expandedIndex === index ? 'mdi:minus' : 'mdi:plus'"
            size="small"
            class="footer__heading-icon"
          />
        </button>
        <ul
          v-show="expandedIndex === index"
          class="footer__links footer__links--mobile"
        >
          <li v-for="(link, lIndex) in column.links" :key="lIndex">
            <a
              :href="link.href"
              class="footer__link"
              @click="handleLinkClick(link, $event)"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <!-- Payment icons -->
    <div
      v-if="paymentIcons && paymentIcons.length > 0"
      class="footer__payments"
    >
      <span class="footer__payments-label">Ways to Pay</span>
      <div class="footer__payments-icons">
        <img
          v-for="(payment, index) in paymentIcons"
          :key="index"
          :src="payment.src"
          :alt="payment.alt"
          class="footer__payment-icon"
          loading="lazy"
        />
      </div>
    </div>

    <!-- Bottom bar: copyright left, social right -->
    <div
      v-if="copyright || (socialLinks && socialLinks.length > 0)"
      class="footer__bottom"
    >
      <div class="footer__bottom-inner">
        <div v-if="copyright" class="footer__copyright">
          {{ copyright }}
        </div>
        <div
          v-if="socialLinks && socialLinks.length > 0"
          class="footer__social"
        >
          <a
            v-for="(social, index) in socialLinks"
            :key="index"
            :href="social.href"
            class="footer__social-link"
            :aria-label="social.label"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WIcons :icon="social.icon" size="medium" />
          </a>
        </div>
      </div>
    </div>

    <!-- Extra slot for anything else -->
    <slot />
  </footer>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import WIcons from '../WIcons/WIcons.vue';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterSocialLink {
  icon: string;
  href: string;
  label: string;
}

export interface FooterPaymentIcon {
  src: string;
  alt: string;
}

export interface FooterProps {
  columns?: FooterColumn[];
  socialLinks?: FooterSocialLink[];
  paymentIcons?: FooterPaymentIcon[];
  copyright?: string;
  ariaLabel?: string;
}

withDefaults(defineProps<FooterProps>(), {
  columns: () => [],
  socialLinks: () => [],
  paymentIcons: () => [],
  copyright: '',
  ariaLabel: 'Site footer',
});

const emit = defineEmits<{
  navigate: [link: FooterLink, event: MouseEvent];
}>();

const expandedIndex = ref<number | null>(null);

function toggleColumn(index: number) {
  expandedIndex.value = expandedIndex.value === index ? null : index;
}

function handleLinkClick(link: FooterLink, event: MouseEvent) {
  emit('navigate', link, event);
}
</script>
