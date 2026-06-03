<template>
  <article class="product-card" :class="[`product-card--${variant}`]">
    <!-- Badges -->
    <div v-if="$slots.badge || badge" class="product-card__badge">
      <slot name="badge">
        <WFlag v-if="badge" :variant="badgeVariant" size="small">{{
          badge
        }}</WFlag>
      </slot>
    </div>

    <!-- Wishlist -->
    <WIconButton
      v-if="showWishlist"
      :icon="wishlisted ? 'mdi:heart' : 'mdi:heart-outline'"
      variant="ghost"
      size="small"
      :ariaLabel="wishlisted ? 'Remove from wishlist' : 'Add to wishlist'"
      class="product-card__wishlist"
      @click="$emit('toggleWishlist')"
    />

    <!-- Image -->
    <a
      v-if="href"
      :href="href"
      class="product-card__image-link"
      :aria-label="title"
      @click="$emit('navigate', $event)"
    >
      <WImage
        :src="image"
        :alt="title"
        aspect-ratio="1/1"
        fit="contain"
        class="product-card__image"
      />
    </a>
    <div v-else class="product-card__image-wrap">
      <WImage
        :src="image"
        :alt="title"
        aspect-ratio="1/1"
        fit="contain"
        class="product-card__image"
      />
    </div>

    <!-- Body -->
    <div class="product-card__body">
      <!-- Title -->
      <a
        v-if="href"
        :href="href"
        class="product-card__title-link"
        @click="$emit('navigate', $event)"
      >
        <h3 class="product-card__title">{{ title }}</h3>
      </a>
      <h3 v-else class="product-card__title">{{ title }}</h3>

      <!-- Subtitle / SKU -->
      <p v-if="subtitle" class="product-card__subtitle">{{ subtitle }}</p>

      <!-- Rating -->
      <WRatingStars
        v-if="rating !== undefined"
        :rating="rating"
        :review-count="reviewCount"
        :review-href="reviewHref"
        size="small"
        class="product-card__rating"
      />

      <!-- Price -->
      <WPriceBlock
        :price="price"
        :was-price="wasPrice"
        :inc-vat-price="incVatPrice"
        :ex-vat-price="exVatPrice"
        :vat-priority="vatPriority"
        :per-unit-price="perUnitPrice"
        :per-unit-label="perUnitLabel"
        :savings-text="savingsText"
        size="small"
        class="product-card__price"
      />

      <!-- Delivery info slot -->
      <div v-if="$slots.delivery" class="product-card__delivery">
        <slot name="delivery" />
      </div>

      <!-- Actions -->
      <div class="product-card__actions">
        <slot name="actions">
          <WQuantitySelector
            v-if="showQuantity"
            :modelValue="quantity"
            :min="1"
            :max="maxQuantity"
            size="small"
            @update:modelValue="$emit('update:quantity', $event)"
          />
          <WButton
            variant="primary"
            :size="showQuantity ? 'small' : 'medium'"
            :disabled="!inStock"
            :loading="addingToBasket"
            class="product-card__add-btn"
            @click="$emit('addToBasket')"
          >
            {{ inStock ? addToBasketLabel : outOfStockLabel }}
          </WButton>
        </slot>
      </div>
    </div>
  </article>
</template>

<script lang="ts" setup>
import WButton from '../WButton/WButton.vue';
import WFlag from '../WFlag/WFlag.vue';
import WIconButton from '../WIconButton/WIconButton.vue';
import WImage from '../WImage/WImage.vue';
import WPriceBlock from '../WPriceBlock/WPriceBlock.vue';
import WQuantitySelector from '../WQuantitySelector/WQuantitySelector.vue';
import WRatingStars from '../WRatingStars/WRatingStars.vue';
import type { VatPriority } from '../WPriceBlock/WPriceBlock.vue';

export type ProductCardVariant = 'default' | 'compact' | 'horizontal';

export interface ProductCardProps {
  // Core
  image: string;
  title: string;
  subtitle?: string;
  href?: string;
  variant?: ProductCardVariant;

  // Pricing
  price: number;
  wasPrice?: number;
  incVatPrice?: number;
  exVatPrice?: number;
  vatPriority?: VatPriority;
  perUnitPrice?: number;
  perUnitLabel?: string;
  savingsText?: string;

  // Rating
  rating?: number;
  reviewCount?: number;
  reviewHref?: string;

  // Badge
  badge?: string;
  badgeVariant?: 'primary' | 'success' | 'warning' | 'error' | 'info';

  // Stock & basket
  inStock?: boolean;
  quantity?: number;
  maxQuantity?: number;
  showQuantity?: boolean;
  addingToBasket?: boolean;
  addToBasketLabel?: string;
  outOfStockLabel?: string;

  // Wishlist
  showWishlist?: boolean;
  wishlisted?: boolean;
}

withDefaults(defineProps<ProductCardProps>(), {
  subtitle: undefined,
  href: undefined,
  variant: 'default',
  wasPrice: undefined,
  incVatPrice: undefined,
  exVatPrice: undefined,
  vatPriority: 'inc',
  perUnitPrice: undefined,
  perUnitLabel: 'per m²',
  savingsText: undefined,
  rating: undefined,
  reviewCount: undefined,
  reviewHref: undefined,
  badge: undefined,
  badgeVariant: 'error',
  inStock: true,
  quantity: 1,
  maxQuantity: undefined,
  showQuantity: false,
  addingToBasket: false,
  addToBasketLabel: 'Add to basket',
  outOfStockLabel: 'Out of stock',
  showWishlist: false,
  wishlisted: false,
});

defineEmits<{
  addToBasket: [];
  'update:quantity': [value: number];
  navigate: [event: MouseEvent];
  toggleWishlist: [];
}>();
</script>
