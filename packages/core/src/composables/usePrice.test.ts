import { ref } from 'vue';
import { usePrice } from './usePrice';

describe('usePrice', () => {
  it('formats price with default currency symbol', () => {
    const { formattedPrice } = usePrice({ price: 35 });
    expect(formattedPrice.value).toBe('£35.00');
  });

  it('formats price with custom currency symbol', () => {
    const { formattedPrice } = usePrice({ price: 25, currencySymbol: '$' });
    expect(formattedPrice.value).toBe('$25.00');
  });

  it('formats price with two decimal places', () => {
    const { formattedPrice } = usePrice({ price: 9.9 });
    expect(formattedPrice.value).toBe('£9.90');
  });

  it('returns primaryPrice as the base price by default', () => {
    const { primaryPrice } = usePrice({ price: 42 });
    expect(primaryPrice.value).toBe(42);
  });

  it('uses priceFrom as primaryPrice when set', () => {
    const { primaryPrice, isFromPrice } = usePrice({
      price: 50,
      priceFrom: 30,
    });
    expect(primaryPrice.value).toBe(30);
    expect(isFromPrice.value).toBe(true);
  });

  it('isFromPrice is false when priceFrom is not set', () => {
    const { isFromPrice } = usePrice({ price: 50 });
    expect(isFromPrice.value).toBe(false);
  });

  it('uses incVatPrice when vatPriority is inc', () => {
    const { primaryPrice } = usePrice({
      price: 100,
      incVatPrice: 120,
      exVatPrice: 100,
      vatPriority: 'inc',
    });
    expect(primaryPrice.value).toBe(120);
  });

  it('uses exVatPrice when vatPriority is ex', () => {
    const { primaryPrice } = usePrice({
      price: 100,
      incVatPrice: 120,
      exVatPrice: 100,
      vatPriority: 'ex',
    });
    expect(primaryPrice.value).toBe(100);
  });

  it('falls back to base price when vatPriority price is undefined', () => {
    const { primaryPrice } = usePrice({
      price: 50,
      vatPriority: 'ex',
      exVatPrice: undefined,
    });
    expect(primaryPrice.value).toBe(50);
  });

  it('showVatToggle is true when inc priority and exVat is available', () => {
    const { showVatToggle } = usePrice({
      price: 100,
      incVatPrice: 120,
      exVatPrice: 100,
      vatPriority: 'inc',
    });
    expect(showVatToggle.value).toBe(true);
  });

  it('showVatToggle is true when ex priority and incVat is available', () => {
    const { showVatToggle } = usePrice({
      price: 100,
      incVatPrice: 120,
      exVatPrice: 100,
      vatPriority: 'ex',
    });
    expect(showVatToggle.value).toBe(true);
  });

  it('showVatToggle is false when only one vat price is available', () => {
    const { showVatToggle } = usePrice({
      price: 100,
      incVatPrice: 120,
      vatPriority: 'inc',
    });
    expect(showVatToggle.value).toBe(false);
  });

  it('showVatToggle is false when no vat prices are set', () => {
    const { showVatToggle } = usePrice({ price: 100 });
    expect(showVatToggle.value).toBe(false);
  });

  it('formattedWasPrice returns formatted was price', () => {
    const { formattedWasPrice } = usePrice({ price: 30, wasPrice: 50 });
    expect(formattedWasPrice.value).toBe('£50.00');
  });

  it('formattedWasPrice returns undefined when wasPrice not set', () => {
    const { formattedWasPrice } = usePrice({ price: 30 });
    expect(formattedWasPrice.value).toBeUndefined();
  });

  it('formattedPerUnit returns formatted per-unit price with default label', () => {
    const { formattedPerUnit } = usePrice({ price: 10, perUnitPrice: 2.5 });
    expect(formattedPerUnit.value).toBe('£2.50 per m²');
  });

  it('formattedPerUnit returns formatted per-unit price with custom label', () => {
    const { formattedPerUnit } = usePrice({
      price: 10,
      perUnitPrice: 3,
      perUnitLabel: 'per litre',
    });
    expect(formattedPerUnit.value).toBe('£3.00 per litre');
  });

  it('formattedPerUnit returns undefined when perUnitPrice not set', () => {
    const { formattedPerUnit } = usePrice({ price: 10 });
    expect(formattedPerUnit.value).toBeUndefined();
  });

  it('formatPrice utility works standalone', () => {
    const { formatPrice } = usePrice({ price: 0 });
    expect(formatPrice(99.9)).toBe('£99.90');
    expect(formatPrice(0)).toBe('£0.00');
    expect(formatPrice(1000)).toBe('£1000.00');
  });

  it('reacts to ref-based price changes', () => {
    const price = ref(10);
    const { primaryPrice, formattedPrice } = usePrice({ price });
    expect(primaryPrice.value).toBe(10);
    price.value = 20;
    expect(primaryPrice.value).toBe(20);
    expect(formattedPrice.value).toBe('£20.00');
  });

  it('priceFrom takes precedence over vat prices', () => {
    const { primaryPrice } = usePrice({
      price: 100,
      priceFrom: 50,
      incVatPrice: 120,
      exVatPrice: 100,
      vatPriority: 'inc',
    });
    expect(primaryPrice.value).toBe(50);
  });
});
