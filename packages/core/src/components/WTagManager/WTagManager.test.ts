import { mount } from '@vue/test-utils';
import WTagManager from './WTagManager.vue';

describe('WTagManager', () => {
  const mountTm = (props = {}) => {
    return mount(WTagManager, {
      props: { containerId: 'GTM-TEST', ...props },
      global: { config: { warnHandler: () => {} } },
    });
  };

  it('renders component', () => {
    const wrapper = mountTm();
    expect(wrapper.find('.tag-manager').exists()).toBe(true);
  });

  it('defaults to gtm provider', () => {
    const wrapper = mountTm();
    expect(wrapper.props('provider')).toBe('gtm');
  });

  it('defaults to live environment', () => {
    const wrapper = mountTm();
    expect(wrapper.props('environment')).toBe('live');
  });

  it('accepts containerId prop', () => {
    const wrapper = mountTm({ containerId: 'GTM-ABC123' });
    expect(wrapper.props('containerId')).toBe('GTM-ABC123');
  });

  it('accepts nonce prop', () => {
    const wrapper = mountTm({ nonce: 'abc123' });
    expect(wrapper.props('nonce')).toBe('abc123');
  });

  it('accepts custom provider', () => {
    const wrapper = mountTm({ provider: 'custom' });
    expect(wrapper.props('provider')).toBe('custom');
  });

  it('accepts scriptUrl for custom provider', () => {
    const wrapper = mountTm({
      provider: 'custom',
      scriptUrl: 'https://example.com/analytics.js',
    });
    expect(wrapper.props('scriptUrl')).toBe('https://example.com/analytics.js');
  });

  it('accepts scriptTemplate for custom provider', () => {
    const template = 'console.log("{{containerId}}")';
    const wrapper = mountTm({
      provider: 'custom',
      scriptTemplate: template,
    });
    expect(wrapper.props('scriptTemplate')).toBe(template);
  });

  it('accepts environment prop', () => {
    const wrapper = mountTm({ environment: 'staging' });
    expect(wrapper.props('environment')).toBe('staging');
  });
});
