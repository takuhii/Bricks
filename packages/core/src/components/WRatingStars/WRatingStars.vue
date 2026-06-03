<template>
  <div class="rating-stars" :class="[`rating-stars--${size}`]">
    <div
      class="rating-stars__stars"
      :aria-label="`Rated ${rating} out of ${maxStars} stars`"
    >
      <span
        v-for="i in maxStars"
        :key="i"
        class="rating-stars__star"
        aria-hidden="true"
      >
        <WIcons
          :icon="starIcon(i)"
          :size="iconSize"
          class="rating-stars__icon"
          :class="[`rating-stars__icon--${starState(i)}`]"
        />
      </span>
    </div>

    <span v-if="showValue" class="rating-stars__value">{{
      formattedRating
    }}</span>

    <component
      :is="reviewHref ? 'a' : 'span'"
      v-if="reviewCount !== undefined"
      :href="reviewHref"
      class="rating-stars__count"
      :class="{ 'rating-stars__count--link': reviewHref }"
    >
      ({{ reviewCount }}
      {{ reviewCount === 1 ? reviewLabel : reviewLabelPlural }})
    </component>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import WIcons from '../WIcons/WIcons.vue';

export type RatingStarsSize = 'small' | 'medium' | 'large';

export interface RatingStarsProps {
  rating: number;
  maxStars?: number;
  reviewCount?: number;
  reviewHref?: string;
  reviewLabel?: string;
  reviewLabelPlural?: string;
  showValue?: boolean;
  size?: RatingStarsSize;
}

const props = withDefaults(defineProps<RatingStarsProps>(), {
  maxStars: 5,
  reviewCount: undefined,
  reviewHref: undefined,
  reviewLabel: 'review',
  reviewLabelPlural: 'reviews',
  showValue: false,
  size: 'medium',
});

const iconSize = computed(() => {
  const map = { small: 'small', medium: 'small', large: 'medium' } as const;
  return map[props.size];
});

const formattedRating = computed(() => props.rating.toFixed(1));

function starState(index: number): 'full' | 'half' | 'empty' {
  if (index <= Math.floor(props.rating)) return 'full';
  if (index - 0.5 <= props.rating) return 'half';
  return 'empty';
}

function starIcon(index: number): string {
  const state = starState(index);
  if (state === 'full') return 'mdi:star';
  if (state === 'half') return 'mdi:star-half-full';
  return 'mdi:star-outline';
}
</script>
