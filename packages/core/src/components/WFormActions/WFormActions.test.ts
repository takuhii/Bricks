import { mount } from '@vue/test-utils';
import WFormActions from './WFormActions.vue';

describe('WFormActions', () => {
  it('renders with default alignment', () => {
    const wrapper = mount(WFormActions, {
      slots: {
        default: '<button>Submit</button>',
      },
    });

    expect(wrapper.find('.form-actions').exists()).toBe(true);
    expect(wrapper.find('.form-actions--left').exists()).toBe(true);
    expect(wrapper.html()).toContain('<button>Submit</button>');
  });

  it('applies alignment classes correctly', () => {
    const alignments = ['left', 'right', 'center', 'space-between'] as const;

    for (const alignment of alignments) {
      const wrapper = mount(WFormActions, {
        props: { alignment },
        slots: {
          default: '<button>Test</button>',
        },
      });

      expect(wrapper.find(`.form-actions--${alignment}`).exists()).toBe(true);
    }
  });
});
