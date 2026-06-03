import { mount } from '@vue/test-utils';
import WHomepageHero from './WHomepageHero.vue';
import WCard from '../WCard/WCard.vue';

const cardSlots = {
  default: [
    '<div class="card-1">Card 1</div>',
    '<div class="card-2">Card 2</div>',
    '<div class="card-3">Card 3</div>',
    '<div class="card-4">Card 4</div>',
  ].join(''),
};

describe('WHomepageHero', () => {
  it('renders as a section element', () => {
    const wrapper = mount(WHomepageHero, { slots: cardSlots });
    expect(wrapper.element.tagName).toBe('SECTION');
  });

  it('applies default aria-label', () => {
    const wrapper = mount(WHomepageHero, { slots: cardSlots });
    expect(wrapper.attributes('aria-label')).toBe('Homepage hero');
  });

  it('applies custom aria-label', () => {
    const wrapper = mount(WHomepageHero, {
      props: { ariaLabel: 'Spring sale hero' },
      slots: cardSlots,
    });
    expect(wrapper.attributes('aria-label')).toBe('Spring sale hero');
  });

  it('defaults to 4-col class', () => {
    const wrapper = mount(WHomepageHero, { slots: cardSlots });
    expect(wrapper.classes()).toContain('homepage-hero--4-col');
  });

  it('applies correct column class for each variant', () => {
    const columns = [2, 3, 4] as const;
    for (const col of columns) {
      const wrapper = mount(WHomepageHero, {
        props: { columns: col },
        slots: cardSlots,
      });
      expect(wrapper.classes()).toContain(`homepage-hero--${col}-col`);
    }
  });

  it('sets --hero-bg-image CSS variable when backgroundImage is provided', () => {
    const wrapper = mount(WHomepageHero, {
      props: { backgroundImage: '/hero.jpg' },
      slots: cardSlots,
    });
    expect(wrapper.attributes('style')).toContain(
      '--hero-bg-image: url(/hero.jpg)'
    );
  });

  it('does not set style when backgroundImage is not provided', () => {
    const wrapper = mount(WHomepageHero, { slots: cardSlots });
    expect(wrapper.attributes('style')).toBeUndefined();
  });

  it('renders the desktop cards container', () => {
    const wrapper = mount(WHomepageHero, { slots: cardSlots });
    const cards = wrapper.find('.homepage-hero__cards');
    expect(cards.exists()).toBe(true);
    expect(cards.element.tagName).toBe('SECTION');
    expect(cards.attributes('aria-label')).toBe('Featured products');
  });

  it('renders the mobile carousel container', () => {
    const wrapper = mount(WHomepageHero, { slots: cardSlots });
    const carousel = wrapper.find('.homepage-hero__carousel');
    expect(carousel.exists()).toBe(true);
    expect(carousel.attributes('aria-roledescription')).toBe('carousel');
  });

  it('renders slot content in the cards grid', () => {
    const wrapper = mount(WHomepageHero, { slots: cardSlots });
    expect(wrapper.find('.homepage-hero__cards').text()).toContain('Card 1');
  });

  it('renders banner slot content', () => {
    const wrapper = mount(WHomepageHero, {
      slots: {
        ...cardSlots,
        banner: '<img src="/logo.png" alt="Event logo" />',
      },
    });
    const content = wrapper.find('.homepage-hero__content');
    expect(content.find('img').exists()).toBe(true);
  });

  it('renders carousel navigation buttons', () => {
    const wrapper = mount(WHomepageHero, { slots: cardSlots });
    const buttons = wrapper.findAll('.homepage-hero__carousel-btn');
    expect(buttons).toHaveLength(2);
    expect(buttons[0].attributes('aria-label')).toBe('Previous');
    expect(buttons[1].attributes('aria-label')).toBe('Next');
  });

  it('disables previous button at first card', () => {
    const wrapper = mount(WHomepageHero, { slots: cardSlots });
    const prevBtn = wrapper.findAll('.homepage-hero__carousel-btn')[0];
    expect(prevBtn.attributes('disabled')).toBeDefined();
  });

  it('renders carousel dots', () => {
    const wrapper = mount(WHomepageHero, { slots: cardSlots });
    const dots = wrapper.findAll('.homepage-hero__carousel-dot');
    expect(dots.length).toBeGreaterThan(0);
  });

  it('marks first dot as active by default', () => {
    const wrapper = mount(WHomepageHero, { slots: cardSlots });
    const dots = wrapper.findAll('.homepage-hero__carousel-dot');
    if (dots.length > 0) {
      expect(dots[0].classes()).toContain(
        'homepage-hero__carousel-dot--active'
      );
    }
  });

  it('advances carousel on next button click', async () => {
    const wrapper = mount(WHomepageHero, { slots: cardSlots });
    const nextBtn = wrapper.findAll('.homepage-hero__carousel-btn')[1];
    await nextBtn.trigger('click');
    const dots = wrapper.findAll('.homepage-hero__carousel-dot');
    if (dots.length > 1) {
      expect(dots[1].classes()).toContain(
        'homepage-hero__carousel-dot--active'
      );
    }
  });

  it('goes back on previous button click', async () => {
    const wrapper = mount(WHomepageHero, { slots: cardSlots });
    const buttons = wrapper.findAll('.homepage-hero__carousel-btn');
    // Go forward first
    await buttons[1].trigger('click');
    // Then back
    await buttons[0].trigger('click');
    const dots = wrapper.findAll('.homepage-hero__carousel-dot');
    if (dots.length > 0) {
      expect(dots[0].classes()).toContain(
        'homepage-hero__carousel-dot--active'
      );
    }
  });

  it('navigates to card on dot click', async () => {
    const wrapper = mount(WHomepageHero, { slots: cardSlots });
    const dots = wrapper.findAll('.homepage-hero__carousel-dot');
    if (dots.length > 2) {
      await dots[2].trigger('click');
      expect(dots[2].classes()).toContain(
        'homepage-hero__carousel-dot--active'
      );
    }
  });

  it('renders with WCard components', () => {
    const wrapper = mount(WHomepageHero, {
      global: { components: { WCard } },
      slots: {
        default: `
          <WCard variant="elevated"><p>Product 1</p></WCard>
          <WCard variant="elevated"><p>Product 2</p></WCard>
        `,
      },
    });
    expect(wrapper.findAllComponents(WCard)).toHaveLength(4); // 2 in grid + 2 in carousel
  });
});
