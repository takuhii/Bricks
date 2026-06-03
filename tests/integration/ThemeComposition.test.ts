import { mount } from '@vue/test-utils';
import WThemeProvider from '../../packages/core/src/components/WThemeProvider.vue';
import WButton from '../../packages/core/src/components/WButton.vue';
import { defaultTheme } from '../../packages/brand/src/themes';
import type { BrandTheme } from '../../packages/core/src/themes';

const altTheme: BrandTheme = {
  colorPrimary: '#e4002b',
  colorPrimaryDark: '#b8001f',
  colorPrimaryLight: '#ff3355',
  colorPrimaryActive: '#8a0015',
  colorPrimaryLightBg: '#fde8ec',
  colorPrimaryAlpha10: 'rgba(228, 0, 43, 0.10)',
  colorPrimaryAlpha15: 'rgba(228, 0, 43, 0.15)',
  colorPrimaryAlpha8: 'rgba(228, 0, 43, 0.08)',
  fontHeading: '"Alt Display", serif',
  fontBody: '"Alt Text", sans-serif',
};

describe('Theme composition integration', () => {
  it('renders components inside WThemeProvider', () => {
    const wrapper = mount(WThemeProvider, {
      props: { theme: defaultTheme },
      slots: {
        default: {
          components: { WButton },
          template: '<WButton variant="primary">Themed</WButton>',
        },
      },
    });

    expect(wrapper.findComponent(WButton).exists()).toBe(true);
    expect(wrapper.findComponent(WButton).text()).toBe('Themed');
  });

  it('applies custom theme CSS vars to child components', () => {
    const wrapper = mount(WThemeProvider, {
      props: { theme: altTheme },
      slots: {
        default: {
          components: { WButton },
          template: '<WButton>Styled</WButton>',
        },
      },
    });

    const style = wrapper.element.style;
    expect(style.getPropertyValue('--brand-primary')).toBe('#e4002b');
    expect(style.getPropertyValue('--font-body')).toBe('"Alt Text", sans-serif');
  });

  it('supports nested theme providers', () => {
    const wrapper = mount({
      components: { WThemeProvider, WButton },
      template: `
        <WThemeProvider :theme="outer">
          <WButton class="outer-btn">Outer</WButton>
          <WThemeProvider :theme="inner">
            <WButton class="inner-btn">Inner</WButton>
          </WThemeProvider>
        </WThemeProvider>
      `,
      data: () => ({
        outer: defaultTheme,
        inner: altTheme,
      }),
    });

    const providers = wrapper.findAllComponents(WThemeProvider);
    expect(providers).toHaveLength(2);

    const outerStyle = providers[0].element.style;
    const innerStyle = providers[1].element.style;

    expect(outerStyle.getPropertyValue('--brand-primary')).toBe(defaultTheme.colorPrimary);
    expect(innerStyle.getPropertyValue('--brand-primary')).toBe(altTheme.colorPrimary);
  });
});
