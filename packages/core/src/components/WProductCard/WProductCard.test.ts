import { mount } from '@vue/test-utils';
import WProductCard from './WProductCard.vue';
import WButton from '../WButton/WButton.vue';
import WFlag from '../WFlag/WFlag.vue';
import WImage from '../WImage/WImage.vue';
import WPriceBlock from '../WPriceBlock/WPriceBlock.vue';
import WQuantitySelector from '../WQuantitySelector/WQuantitySelector.vue';
import WRatingStars from '../WRatingStars/WRatingStars.vue';

const baseProps = {
  image: '/product.jpg',
  title: 'Test Product',
  price: 35,
};

describe('WProductCard', () => {
  it('renders as an article element', () => {
    const wrapper = mount(WProductCard, { props: baseProps });
    expect(wrapper.element.tagName).toBe('ARTICLE');
  });

  it('renders WImage with product image', () => {
    const wrapper = mount(WProductCard, { props: baseProps });
    const img = wrapper.findComponent(WImage);
    expect(img.exists()).toBe(true);
    expect(img.props('src')).toBe('/product.jpg');
  });

  it('renders product title', () => {
    const wrapper = mount(WProductCard, { props: baseProps });
    expect(wrapper.find('.product-card__title').text()).toBe('Test Product');
  });

  it('renders title as link when href provided', () => {
    const wrapper = mount(WProductCard, {
      props: { ...baseProps, href: '/product/1' },
    });
    const link = wrapper.find('.product-card__title-link');
    expect(link.exists()).toBe(true);
    expect(link.attributes('href')).toBe('/product/1');
  });

  it('renders image as link when href provided', () => {
    const wrapper = mount(WProductCard, {
      props: { ...baseProps, href: '/product/1' },
    });
    expect(wrapper.find('.product-card__image-link').attributes('href')).toBe(
      '/product/1'
    );
  });

  it('renders subtitle when provided', () => {
    const wrapper = mount(WProductCard, {
      props: { ...baseProps, subtitle: 'SKU: 123' },
    });
    expect(wrapper.find('.product-card__subtitle').text()).toBe('SKU: 123');
  });

  it('does not render subtitle when not provided', () => {
    const wrapper = mount(WProductCard, { props: baseProps });
    expect(wrapper.find('.product-card__subtitle').exists()).toBe(false);
  });

  it('renders WRatingStars when rating provided', () => {
    const wrapper = mount(WProductCard, {
      props: { ...baseProps, rating: 4.5, reviewCount: 42 },
    });
    const stars = wrapper.findComponent(WRatingStars);
    expect(stars.exists()).toBe(true);
    expect(stars.props('rating')).toBe(4.5);
    expect(stars.props('reviewCount')).toBe(42);
  });

  it('does not render rating when not provided', () => {
    const wrapper = mount(WProductCard, { props: baseProps });
    expect(wrapper.findComponent(WRatingStars).exists()).toBe(false);
  });

  it('renders WPriceBlock', () => {
    const wrapper = mount(WProductCard, {
      props: { ...baseProps, wasPrice: 42 },
    });
    const price = wrapper.findComponent(WPriceBlock);
    expect(price.exists()).toBe(true);
    expect(price.props('price')).toBe(35);
    expect(price.props('wasPrice')).toBe(42);
  });

  it('passes VAT priority to WPriceBlock', () => {
    const wrapper = mount(WProductCard, {
      props: {
        ...baseProps,
        exVatPrice: 29.17,
        incVatPrice: 35,
        vatPriority: 'ex',
      },
    });
    expect(wrapper.findComponent(WPriceBlock).props('vatPriority')).toBe('ex');
  });

  it('renders add to basket button', () => {
    const wrapper = mount(WProductCard, { props: baseProps });
    const btn = wrapper.findComponent(WButton);
    expect(btn.exists()).toBe(true);
    expect(btn.text()).toContain('Add to basket');
  });

  it('shows out of stock label when not in stock', () => {
    const wrapper = mount(WProductCard, {
      props: { ...baseProps, inStock: false },
    });
    const btn = wrapper.findComponent(WButton);
    expect(btn.text()).toContain('Out of stock');
    expect(btn.props('disabled')).toBe(true);
  });

  it('emits addToBasket on button click', async () => {
    const wrapper = mount(WProductCard, { props: baseProps });
    await wrapper.findComponent(WButton).trigger('click');
    expect(wrapper.emitted('addToBasket')).toBeTruthy();
  });

  it('shows quantity selector when showQuantity is true', () => {
    const wrapper = mount(WProductCard, {
      props: { ...baseProps, showQuantity: true },
    });
    expect(wrapper.findComponent(WQuantitySelector).exists()).toBe(true);
  });

  it('does not show quantity selector by default', () => {
    const wrapper = mount(WProductCard, { props: baseProps });
    expect(wrapper.findComponent(WQuantitySelector).exists()).toBe(false);
  });

  it('renders badge when provided', () => {
    const wrapper = mount(WProductCard, {
      props: { ...baseProps, badge: 'Sale' },
    });
    const flag = wrapper.findComponent(WFlag);
    expect(flag.exists()).toBe(true);
    expect(flag.text()).toBe('Sale');
  });

  it('does not render badge when not provided', () => {
    const wrapper = mount(WProductCard, { props: baseProps });
    expect(wrapper.find('.product-card__badge').exists()).toBe(false);
  });

  it('applies default variant', () => {
    const wrapper = mount(WProductCard, { props: baseProps });
    expect(wrapper.classes()).toContain('product-card--default');
  });

  it('applies all variant options', () => {
    const variants = ['default', 'compact', 'horizontal'] as const;
    for (const variant of variants) {
      const wrapper = mount(WProductCard, { props: { ...baseProps, variant } });
      expect(wrapper.classes()).toContain(`product-card--${variant}`);
    }
  });

  it('emits navigate on image link click', async () => {
    const wrapper = mount(WProductCard, {
      props: { ...baseProps, href: '/p/1' },
    });
    await wrapper.find('.product-card__image-link').trigger('click');
    expect(wrapper.emitted('navigate')).toBeTruthy();
  });

  it('emits navigate on title link click', async () => {
    const wrapper = mount(WProductCard, {
      props: { ...baseProps, href: '/p/1' },
    });
    await wrapper.find('.product-card__title-link').trigger('click');
    expect(wrapper.emitted('navigate')).toBeTruthy();
  });

  it('shows loading state on add button', () => {
    const wrapper = mount(WProductCard, {
      props: { ...baseProps, addingToBasket: true },
    });
    expect(wrapper.findComponent(WButton).props('loading')).toBe(true);
  });

  it('renders delivery slot when provided', () => {
    const wrapper = mount(WProductCard, {
      props: baseProps,
      slots: { delivery: '<span class="del">Free delivery</span>' },
    });
    expect(wrapper.find('.product-card__delivery .del').text()).toBe(
      'Free delivery'
    );
  });
});
