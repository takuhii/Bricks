import { mount } from '@vue/test-utils';
import WFormFieldGroup from './WFormFieldGroup.vue';

describe('WFormFieldGroup', () => {
  it('renders with default props', () => {
    const wrapper = mount(WFormFieldGroup, {
      slots: {
        default: '<input type="text"><input type="email">',
      },
    });

    expect(wrapper.find('.form-field-group').exists()).toBe(true);
    expect(wrapper.html()).toContain('<input type="text">');
    expect(wrapper.html()).toContain('<input type="email">');
  });
});
