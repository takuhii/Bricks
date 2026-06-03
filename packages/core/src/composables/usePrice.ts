import { computed, type Ref, toValue, type MaybeRefOrGetter } from 'vue';

export type VatPriority = 'inc' | 'ex';

export interface UsePriceOptions {
  price: MaybeRefOrGetter<number>;
  wasPrice?: MaybeRefOrGetter<number | undefined>;
  priceFrom?: MaybeRefOrGetter<number | undefined>;
  incVatPrice?: MaybeRefOrGetter<number | undefined>;
  exVatPrice?: MaybeRefOrGetter<number | undefined>;
  vatPriority?: MaybeRefOrGetter<VatPriority>;
  perUnitPrice?: MaybeRefOrGetter<number | undefined>;
  perUnitLabel?: MaybeRefOrGetter<string>;
  currencySymbol?: MaybeRefOrGetter<string>;
}

export interface UsePriceReturn {
  /** The resolved primary display price */
  primaryPrice: Ref<number>;
  /** Whether to show the VAT toggle line */
  showVatToggle: Ref<boolean>;
  /** Whether this is a "From" price */
  isFromPrice: Ref<boolean>;
  /** Format a number as a price string (e.g. "£35.00") */
  formatPrice: (value: number) => string;
  /** The primary price formatted as a string */
  formattedPrice: Ref<string>;
  /** The was-price formatted, or undefined if not set */
  formattedWasPrice: Ref<string | undefined>;
  /** The per-unit price formatted with label, or undefined if not set */
  formattedPerUnit: Ref<string | undefined>;
}

export function usePrice(options: UsePriceOptions): UsePriceReturn {
  const symbol = () => toValue(options.currencySymbol) ?? '£';
  const vatPriority = () => toValue(options.vatPriority) ?? 'inc';

  function formatPrice(value: number): string {
    return `${symbol()}${value.toFixed(2)}`;
  }

  const primaryPrice = computed(() => {
    const from = toValue(options.priceFrom);
    if (from !== undefined) return from;

    const priority = vatPriority();
    const exVat = toValue(options.exVatPrice);
    const incVat = toValue(options.incVatPrice);

    if (priority === 'ex' && exVat !== undefined) return exVat;
    if (priority === 'inc' && incVat !== undefined) return incVat;
    return toValue(options.price);
  });

  const showVatToggle = computed(() => {
    const priority = vatPriority();
    const exVat = toValue(options.exVatPrice);
    const incVat = toValue(options.incVatPrice);

    if (priority === 'ex' && incVat !== undefined) return true;
    if (priority === 'inc' && exVat !== undefined) return true;
    return false;
  });

  const isFromPrice = computed(() => toValue(options.priceFrom) !== undefined);

  const formattedPrice = computed(() => formatPrice(primaryPrice.value));

  const formattedWasPrice = computed(() => {
    const was = toValue(options.wasPrice);
    return was !== undefined ? formatPrice(was) : undefined;
  });

  const formattedPerUnit = computed(() => {
    const perUnit = toValue(options.perUnitPrice);
    if (perUnit === undefined) return undefined;
    const label = toValue(options.perUnitLabel) ?? 'per m²';
    return `${formatPrice(perUnit)} ${label}`;
  });

  return {
    primaryPrice,
    showVatToggle,
    isFromPrice,
    formatPrice,
    formattedPrice,
    formattedWasPrice,
    formattedPerUnit,
  };
}
