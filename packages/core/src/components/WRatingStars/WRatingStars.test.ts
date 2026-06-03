import { mount } from '@vue/test-utils';
import WRatingStars from './WRatingStars.vue';

describe('WRatingStars', () => {
  it('renders the rating container', () => {
    const wrapper = mount(WRatingStars, { props: { rating: 4 } });
    expect(wrapper.find('.rating-stars').exists()).toBe(true);
  });

  it('renders 5 stars by default', () => {
    const wrapper = mount(WRatingStars, { props: { rating: 3 } });
    expect(wrapper.findAll('.rating-stars__star')).toHaveLength(5);
  });

  it('renders custom number of stars', () => {
    const wrapper = mount(WRatingStars, { props: { rating: 3, maxStars: 10 } });
    expect(wrapper.findAll('.rating-stars__star')).toHaveLength(10);
  });

  it('renders full stars correctly', () => {
    const wrapper = mount(WRatingStars, { props: { rating: 3 } });
    const icons = wrapper.findAll('.rating-stars__icon');
    expect(icons[0].classes()).toContain('rating-stars__icon--full');
    expect(icons[1].classes()).toContain('rating-stars__icon--full');
    expect(icons[2].classes()).toContain('rating-stars__icon--full');
    expect(icons[3].classes()).toContain('rating-stars__icon--empty');
    expect(icons[4].classes()).toContain('rating-stars__icon--empty');
  });

  it('renders half stars correctly', () => {
    const wrapper = mount(WRatingStars, { props: { rating: 3.5 } });
    const icons = wrapper.findAll('.rating-stars__icon');
    expect(icons[2].classes()).toContain('rating-stars__icon--full');
    expect(icons[3].classes()).toContain('rating-stars__icon--half');
    expect(icons[4].classes()).toContain('rating-stars__icon--empty');
  });

  it('renders all empty stars for 0 rating', () => {
    const wrapper = mount(WRatingStars, { props: { rating: 0 } });
    const icons = wrapper.findAll('.rating-stars__icon');
    icons.forEach((icon) => {
      expect(icon.classes()).toContain('rating-stars__icon--empty');
    });
  });

  it('renders all full stars for max rating', () => {
    const wrapper = mount(WRatingStars, { props: { rating: 5 } });
    const icons = wrapper.findAll('.rating-stars__icon');
    icons.forEach((icon) => {
      expect(icon.classes()).toContain('rating-stars__icon--full');
    });
  });

  it('shows numeric value when showValue is true', () => {
    const wrapper = mount(WRatingStars, {
      props: { rating: 4.2, showValue: true },
    });
    expect(wrapper.find('.rating-stars__value').text()).toBe('4.2');
  });

  it('does not show value by default', () => {
    const wrapper = mount(WRatingStars, { props: { rating: 4 } });
    expect(wrapper.find('.rating-stars__value').exists()).toBe(false);
  });

  it('shows review count', () => {
    const wrapper = mount(WRatingStars, {
      props: { rating: 4, reviewCount: 127 },
    });
    expect(wrapper.find('.rating-stars__count').text()).toBe('(127 reviews)');
  });

  it('uses singular label for 1 review', () => {
    const wrapper = mount(WRatingStars, {
      props: { rating: 4, reviewCount: 1 },
    });
    expect(wrapper.find('.rating-stars__count').text()).toBe('(1 review)');
  });

  it('does not show review count when not provided', () => {
    const wrapper = mount(WRatingStars, { props: { rating: 4 } });
    expect(wrapper.find('.rating-stars__count').exists()).toBe(false);
  });

  it('renders review count as link when href provided', () => {
    const wrapper = mount(WRatingStars, {
      props: { rating: 4, reviewCount: 42, reviewHref: '#reviews' },
    });
    const count = wrapper.find('.rating-stars__count');
    expect(count.element.tagName).toBe('A');
    expect(count.attributes('href')).toBe('#reviews');
    expect(count.classes()).toContain('rating-stars__count--link');
  });

  it('renders review count as span when no href', () => {
    const wrapper = mount(WRatingStars, {
      props: { rating: 4, reviewCount: 42 },
    });
    expect(wrapper.find('.rating-stars__count').element.tagName).toBe('SPAN');
  });

  it('uses custom review labels', () => {
    const wrapper = mount(WRatingStars, {
      props: {
        rating: 4,
        reviewCount: 5,
        reviewLabel: 'rating',
        reviewLabelPlural: 'ratings',
      },
    });
    expect(wrapper.find('.rating-stars__count').text()).toBe('(5 ratings)');
  });

  it('applies default size class', () => {
    const wrapper = mount(WRatingStars, { props: { rating: 4 } });
    expect(wrapper.classes()).toContain('rating-stars--medium');
  });

  it('applies all size variants', () => {
    const sizes = ['small', 'medium', 'large'] as const;
    for (const size of sizes) {
      const wrapper = mount(WRatingStars, { props: { rating: 4, size } });
      expect(wrapper.classes()).toContain(`rating-stars--${size}`);
    }
  });

  it('has accessible aria-label on stars', () => {
    const wrapper = mount(WRatingStars, { props: { rating: 4.5 } });
    expect(wrapper.find('.rating-stars__stars').attributes('aria-label')).toBe(
      'Rated 4.5 out of 5 stars'
    );
  });

  it('hides individual stars from screen readers', () => {
    const wrapper = mount(WRatingStars, { props: { rating: 4 } });
    const stars = wrapper.findAll('.rating-stars__star');
    stars.forEach((star) => {
      expect(star.attributes('aria-hidden')).toBe('true');
    });
  });
});
