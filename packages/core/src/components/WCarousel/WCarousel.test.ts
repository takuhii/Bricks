import { mount } from '@vue/test-utils';
import WCarousel from './WCarousel.vue';

const cardSlots = {
  default: Array.from(
    { length: 6 },
    (_, i) => `<div class="test-card" data-index="${i}">Card ${i + 1}</div>`
  ).join(''),
};

describe('WCarousel', () => {
  it('renders as a section element', () => {
    const wrapper = mount(WCarousel, { slots: cardSlots });
    expect(wrapper.element.tagName).toBe('SECTION');
  });

  it('applies default aria-label', () => {
    const wrapper = mount(WCarousel, { slots: cardSlots });
    expect(wrapper.attributes('aria-label')).toBe('Content carousel');
  });

  it('has carousel roledescription', () => {
    const wrapper = mount(WCarousel, { slots: cardSlots });
    expect(wrapper.attributes('aria-roledescription')).toBe('carousel');
  });

  it('renders title when provided', () => {
    const wrapper = mount(WCarousel, {
      props: { title: 'Offers' },
      slots: cardSlots,
    });
    expect(wrapper.find('.carousel__title').text()).toBe('Offers');
  });

  it('does not render title when not provided', () => {
    const wrapper = mount(WCarousel, { slots: cardSlots });
    expect(wrapper.find('.carousel__title').exists()).toBe(false);
  });

  it('renders slot content in the track', () => {
    const wrapper = mount(WCarousel, { slots: cardSlots });
    expect(wrapper.findAll('.test-card')).toHaveLength(6);
  });

  it('applies per-view class', () => {
    const wrapper = mount(WCarousel, {
      props: { perView: 3 },
      slots: cardSlots,
    });
    expect(wrapper.find('.carousel__track--3-view').exists()).toBe(true);
  });

  it('applies all per-view variants', () => {
    const views = [1, 2, 3, 4] as const;
    for (const pv of views) {
      const wrapper = mount(WCarousel, {
        props: { perView: pv },
        slots: cardSlots,
      });
      expect(wrapper.find(`.carousel__track--${pv}-view`).exists()).toBe(true);
    }
  });

  it('renders arrows by default', () => {
    const wrapper = mount(WCarousel, { slots: cardSlots });
    expect(wrapper.findAll('.carousel__arrow')).toHaveLength(2);
  });

  it('hides arrows when showArrows is false', () => {
    const wrapper = mount(WCarousel, {
      props: { showArrows: false },
      slots: cardSlots,
    });
    expect(wrapper.findAll('.carousel__arrow')).toHaveLength(0);
  });

  it('renders dots by default', () => {
    const wrapper = mount(WCarousel, { slots: cardSlots });
    expect(wrapper.find('.carousel__dots').exists()).toBe(true);
  });

  it('hides dots when showDots is false', () => {
    const wrapper = mount(WCarousel, {
      props: { showDots: false },
      slots: cardSlots,
    });
    expect(wrapper.find('.carousel__dots').exists()).toBe(false);
  });

  it('marks first dot as active by default', () => {
    const wrapper = mount(WCarousel, { slots: cardSlots });
    const dots = wrapper.findAll('.carousel__dot');
    expect(dots[0].classes()).toContain('carousel__dot--active');
  });

  it('disables prev arrow at start without loop', () => {
    const wrapper = mount(WCarousel, {
      props: { loop: false },
      slots: cardSlots,
    });
    expect(
      wrapper.find('.carousel__arrow--prev').attributes('disabled')
    ).toBeDefined();
  });

  it('does not disable prev arrow at start with loop', () => {
    const wrapper = mount(WCarousel, {
      props: { loop: true },
      slots: cardSlots,
    });
    expect(
      wrapper.find('.carousel__arrow--prev').attributes('disabled')
    ).toBeUndefined();
  });

  it('advances page on next arrow click', async () => {
    const wrapper = mount(WCarousel, {
      props: { perView: 3 },
      slots: cardSlots,
    });
    await wrapper.find('.carousel__arrow--next').trigger('click');
    const dots = wrapper.findAll('.carousel__dot');
    expect(dots[1].classes()).toContain('carousel__dot--active');
  });

  it('goes back on prev arrow click', async () => {
    const wrapper = mount(WCarousel, {
      props: { perView: 3 },
      slots: cardSlots,
    });
    await wrapper.find('.carousel__arrow--next').trigger('click');
    await wrapper.find('.carousel__arrow--prev').trigger('click');
    const dots = wrapper.findAll('.carousel__dot');
    expect(dots[0].classes()).toContain('carousel__dot--active');
  });

  it('navigates on dot click', async () => {
    const wrapper = mount(WCarousel, {
      props: { perView: 3 },
      slots: cardSlots,
    });
    const dots = wrapper.findAll('.carousel__dot');
    await dots[1].trigger('click');
    expect(dots[1].classes()).toContain('carousel__dot--active');
  });

  it('does not show dots or arrows for single page', () => {
    const wrapper = mount(WCarousel, {
      props: { perView: 3 },
      slots: { default: '<div>Card 1</div><div>Card 2</div>' },
    });
    expect(wrapper.find('.carousel__dots').exists()).toBe(false);
    expect(wrapper.findAll('.carousel__arrow')).toHaveLength(0);
  });

  it('renders cta slot when provided', () => {
    const wrapper = mount(WCarousel, {
      slots: {
        ...cardSlots,
        cta: '<a href="/offers">View all offers</a>',
      },
    });
    expect(wrapper.find('.carousel__cta').exists()).toBe(true);
    expect(wrapper.find('.carousel__cta a').attributes('href')).toBe('/offers');
  });

  it('does not render cta area when slot is empty', () => {
    const wrapper = mount(WCarousel, { slots: cardSlots });
    expect(wrapper.find('.carousel__cta').exists()).toBe(false);
  });
});
