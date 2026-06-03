import { defaultTheme } from '@takuhii/bricks-brand';
import { mount } from '@vue/test-utils';
import WThemeProvider from '../WThemeProvider/WThemeProvider.vue';
import type { BrandTheme } from '../../themes/index';

describe('WThemeProvider', () => {
  it('renders slot content', () => {
    const wrapper = mount(WThemeProvider, {
      slots: { default: '<p>Hello</p>' },
    });
    expect(wrapper.find('p').text()).toBe('Hello');
  });

  it('applies Default theme CSS vars when provided', () => {
    const wrapper = mount(WThemeProvider, { props: { theme: defaultTheme } });
    const style = wrapper.element.style;

    expect(style.getPropertyValue('--brand-primary')).toBe(
      defaultTheme.colorPrimary
    );
    expect(style.getPropertyValue('--brand-primary-dark')).toBe(
      defaultTheme.colorPrimaryDark
    );
    expect(style.getPropertyValue('--brand-primary-light')).toBe(
      defaultTheme.colorPrimaryLight
    );
    expect(style.getPropertyValue('--brand-primary-active')).toBe(
      defaultTheme.colorPrimaryActive
    );
    expect(style.getPropertyValue('--brand-primary-light-bg')).toBe(
      defaultTheme.colorPrimaryLightBg
    );
    expect(style.getPropertyValue('--brand-primary-a10')).toBe(
      defaultTheme.colorPrimaryAlpha10
    );
    expect(style.getPropertyValue('--brand-primary-a15')).toBe(
      defaultTheme.colorPrimaryAlpha15
    );
    expect(style.getPropertyValue('--brand-primary-a08')).toBe(
      defaultTheme.colorPrimaryAlpha8
    );
    expect(style.getPropertyValue('--font-heading')).toBe(
      defaultTheme.fontHeading
    );
    expect(style.getPropertyValue('--font-body')).toBe(defaultTheme.fontBody);
  });

  it('applies a custom theme when provided', () => {
    const custom: BrandTheme = {
      colorPrimary: '#e4002b',
      colorPrimaryDark: '#b8001f',
      colorPrimaryLight: '#ff3355',
      colorPrimaryActive: '#8a0015',
      colorPrimaryLightBg: '#fde8ec',
      colorPrimaryAlpha10: 'rgba(228, 0, 43, 0.10)',
      colorPrimaryAlpha15: 'rgba(228, 0, 43, 0.15)',
      colorPrimaryAlpha8: 'rgba(228, 0, 43, 0.08)',
      fontHeading: '"Brand Display", serif',
      fontBody: '"Brand Text", sans-serif',
    };

    const wrapper = mount(WThemeProvider, { props: { theme: custom } });
    const style = wrapper.element.style;

    expect(style.getPropertyValue('--brand-primary')).toBe('#e4002b');
    expect(style.getPropertyValue('--font-heading')).toBe(
      '"Brand Display", serif'
    );
  });

  it('updates CSS vars reactively when theme prop changes', async () => {
    const themeA: BrandTheme = { ...defaultTheme, colorPrimary: '#111' };
    const themeB: BrandTheme = { ...defaultTheme, colorPrimary: '#222' };

    const wrapper = mount(WThemeProvider, { props: { theme: themeA } });
    expect(wrapper.element.style.getPropertyValue('--brand-primary')).toBe(
      '#111'
    );

    await wrapper.setProps({ theme: themeB });
    expect(wrapper.element.style.getPropertyValue('--brand-primary')).toBe(
      '#222'
    );
  });
});
