<template>
  <div class="price-block" :class="[`price-block--${size}`]">
    <!-- Savings callout -->
    <div v-if="savingsText" class="price-block__savings">
      {{ savingsText }}
    </div>

    <!-- Main price row -->
    <div class="price-block__row">
      <span v-if="wasPrice" class="price-block__was">
        {{ formatPrice(wasPrice) }}
      </span>
      <span class="price-block__now">
        <template v-if="priceFrom !== undefined">From </template
        >{{ formatPrice(primaryPrice) }}
      </span>
    </div>

    <!-- Per-unit price -->
    <div v-if="perUnitPrice" class="price-block__per-unit">
      {{ formatPrice(perUnitPrice) }} {{ perUnitLabel }}
    </div>

    <!-- VAT toggle line -->
    <div v-if="showVatToggle" class="price-block__vat">
      <span
        v-if="vatPriority === 'ex' && incVatPrice"
        class="price-block__vat-secondary"
      >
        Inc. VAT {{ formatPrice(incVatPrice) }}
      </span>
      <span
        v-else-if="vatPriority === 'inc' && exVatPrice"
        class="price-block__vat-secondary"
      >
        Ex. VAT {{ formatPrice(exVatPrice) }}
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

export type PriceBlockSize = 'small' | 'medium' | 'large';
export type VatPriority = 'inc' | 'ex';

export interface PriceBlockProps {
  price: number;
  wasPrice?: number;
  priceFrom?: number;
  incVatPrice?: number;
  exVatPrice?: number;
  vatPriority?: VatPriority;
  perUnitPrice?: number;
  perUnitLabel?: string;
  savingsText?: string;
  currencySymbol?: string;
  size?: PriceBlockSize;
}

const props = withDefaults(defineProps<PriceBlockProps>(), {
  wasPrice: undefined,
  priceFrom: undefined,
  incVatPrice: undefined,
  exVatPrice: undefined,
  vatPriority: 'inc',
  perUnitPrice: undefined,
  perUnitLabel: 'per m²',
  savingsText: undefined,
  currencySymbol: '£',
  size: 'medium',
});

const primaryPrice = computed(() => {
  if (props.priceFrom !== undefined) {
    return props.priceFrom;
  }
  if (props.vatPriority === 'ex' && props.exVatPrice !== undefined) {
    return props.exVatPrice;
  }
  if (props.vatPriority === 'inc' && props.incVatPrice !== undefined) {
    return props.incVatPrice;
  }
  return props.price;
});

const showVatToggle = computed(() => {
  if (props.vatPriority === 'ex' && props.incVatPrice !== undefined)
    return true;
  if (props.vatPriority === 'inc' && props.exVatPrice !== undefined)
    return true;
  return false;
});

function formatPrice(value: number): string {
  return `${props.currencySymbol}${value.toFixed(2)}`;
}
</script>
