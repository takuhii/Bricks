import { mount } from '@vue/test-utils';
import WPriceBlock from './WPriceBlock.vue';

describe('WPriceBlock', () => {
  it('renders the price block', () => {
    const wrapper = mount(WPriceBlock, { props: { price: 35 } });
    expect(wrapper.find('.price-block').exists()).toBe(true);
  });

  it('displays the current price', () => {
    const wrapper = mount(WPriceBlock, { props: { price: 35 } });
    expect(wrapper.find('.price-block__now').text()).toBe('£35.00');
  });

  it('displays was price with strikethrough', () => {
    const wrapper = mount(WPriceBlock, { props: { price: 35, wasPrice: 42 } });
    const was = wrapper.find('.price-block__was');
    expect(was.exists()).toBe(true);
    expect(was.text()).toBe('£42.00');
  });

  it('does not show was price when not provided', () => {
    const wrapper = mount(WPriceBlock, { props: { price: 35 } });
    expect(wrapper.find('.price-block__was').exists()).toBe(false);
  });

  it('displays savings callout', () => {
    const wrapper = mount(WPriceBlock, {
      props: { price: 35, savingsText: 'Save 17%' },
    });
    expect(wrapper.find('.price-block__savings').text()).toBe('Save 17%');
  });

  it('does not show savings when not provided', () => {
    const wrapper = mount(WPriceBlock, { props: { price: 35 } });
    expect(wrapper.find('.price-block__savings').exists()).toBe(false);
  });

  it('displays per-unit price', () => {
    const wrapper = mount(WPriceBlock, {
      props: { price: 35, perUnitPrice: 12.5, perUnitLabel: 'per m²' },
    });
    expect(wrapper.find('.price-block__per-unit').text()).toBe('£12.50 per m²');
  });

  it('does not show per-unit when not provided', () => {
    const wrapper = mount(WPriceBlock, { props: { price: 35 } });
    expect(wrapper.find('.price-block__per-unit').exists()).toBe(false);
  });

  it('uses inc-VAT as primary by default', () => {
    const wrapper = mount(WPriceBlock, {
      props: {
        price: 35,
        incVatPrice: 35,
        exVatPrice: 29.17,
        vatPriority: 'inc',
      },
    });
    expect(wrapper.find('.price-block__now').text()).toBe('£35.00');
    expect(wrapper.find('.price-block__vat-secondary').text()).toBe(
      'Ex. VAT £29.17'
    );
  });

  it('uses ex-VAT as primary when vatPriority is ex', () => {
    const wrapper = mount(WPriceBlock, {
      props: {
        price: 35,
        incVatPrice: 35,
        exVatPrice: 29.17,
        vatPriority: 'ex',
      },
    });
    expect(wrapper.find('.price-block__now').text()).toBe('£29.17');
    expect(wrapper.find('.price-block__vat-secondary').text()).toBe(
      'Inc. VAT £35.00'
    );
  });

  it('falls back to price when VAT prices not provided', () => {
    const wrapper = mount(WPriceBlock, {
      props: { price: 35, vatPriority: 'ex' },
    });
    expect(wrapper.find('.price-block__now').text()).toBe('£35.00');
  });

  it('does not show VAT line when no alternate price', () => {
    const wrapper = mount(WPriceBlock, { props: { price: 35 } });
    expect(wrapper.find('.price-block__vat').exists()).toBe(false);
  });

  it('applies default size class', () => {
    const wrapper = mount(WPriceBlock, { props: { price: 35 } });
    expect(wrapper.classes()).toContain('price-block--medium');
  });

  it('applies all size variants', () => {
    const sizes = ['small', 'medium', 'large'] as const;
    for (const size of sizes) {
      const wrapper = mount(WPriceBlock, { props: { price: 35, size } });
      expect(wrapper.classes()).toContain(`price-block--${size}`);
    }
  });

  it('uses custom currency symbol', () => {
    const wrapper = mount(WPriceBlock, {
      props: { price: 35, currencySymbol: '$' },
    });
    expect(wrapper.find('.price-block__now').text()).toBe('$35.00');
  });

  it('formats prices to 2 decimal places', () => {
    const wrapper = mount(WPriceBlock, { props: { price: 5 } });
    expect(wrapper.find('.price-block__now').text()).toBe('£5.00');
  });

  it('uses default per-unit label', () => {
    const wrapper = mount(WPriceBlock, {
      props: { price: 35, perUnitPrice: 10 },
    });
    expect(wrapper.find('.price-block__per-unit').text()).toContain('per m²');
  });

  it('uses custom per-unit label', () => {
    const wrapper = mount(WPriceBlock, {
      props: { price: 35, perUnitPrice: 10, perUnitLabel: 'per litre' },
    });
    expect(wrapper.find('.price-block__per-unit').text()).toContain(
      'per litre'
    );
  });
});
