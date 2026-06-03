import { ref } from 'vue';
import WThemeProvider from './WThemeProvider.vue';
import WBanner from '../WBanner/WBanner.vue';
import WButton from '../WButton/WButton.vue';
import WInput from '../WInput/WInput.vue';
import WLink from '../WLink/WLink.vue';
import type { BrandTheme } from '../../src/themes';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const defaultTheme: BrandTheme = {
  colorPrimary: '#004E9B',
  colorPrimaryDark: '#003c7a',
  colorPrimaryLight: '#336fbf',
  colorPrimaryActive: '#002c5c',
  colorPrimaryLightBg: '#dce8f5',
  colorPrimaryAlpha10: 'rgba(0, 78, 155, 0.10)',
  colorPrimaryAlpha15: 'rgba(0, 78, 155, 0.15)',
  colorPrimaryAlpha8: 'rgba(0, 78, 155, 0.08)',
  fontHeading:
    '"Helvetica Neue", "Whitney", "Helvetica Neue", Arial, sans-serif',
  fontBody: '"Whitney", "Helvetica Neue", Arial, sans-serif',
};

const alternateTheme: BrandTheme = {
  colorPrimary: '#2E7D32',
  colorPrimaryDark: '#1B5E20',
  colorPrimaryLight: '#4CAF50',
  colorPrimaryActive: '#1B5E20',
  colorPrimaryLightBg: '#E8F5E9',
  colorPrimaryAlpha10: 'rgba(46, 125, 50, 0.10)',
  colorPrimaryAlpha15: 'rgba(46, 125, 50, 0.15)',
  colorPrimaryAlpha8: 'rgba(46, 125, 50, 0.08)',
  fontHeading: '"Georgia", "Times New Roman", serif',
  fontBody: '"Verdana", "Geneva", sans-serif',
};

const solarTheme: BrandTheme = {
  colorPrimary: '#51af36',
  colorPrimaryDark: '#3d8a28',
  colorPrimaryLight: '#6ec455',
  colorPrimaryActive: '#2e6b1e',
  colorPrimaryLightBg: '#e8f5e3',
  colorPrimaryAlpha10: 'rgba(81, 175, 54, 0.10)',
  colorPrimaryAlpha15: 'rgba(81, 175, 54, 0.15)',
  colorPrimaryAlpha8: 'rgba(81, 175, 54, 0.08)',
  fontHeading:
    '"Helvetica Neue", "Whitney", "Helvetica Neue", Arial, sans-serif',
  fontBody: '"Whitney", "Helvetica Neue", Arial, sans-serif',
};

const tradeProTheme: BrandTheme = {
  colorPrimary: '#333333',
  colorPrimaryDark: '#1a1a1a',
  colorPrimaryLight: '#555555',
  colorPrimaryActive: '#0d0d0d',
  colorPrimaryLightBg: '#f0f0f0',
  colorPrimaryAlpha10: 'rgba(51, 51, 51, 0.10)',
  colorPrimaryAlpha15: 'rgba(51, 51, 51, 0.15)',
  colorPrimaryAlpha8: 'rgba(51, 51, 51, 0.08)',
  fontHeading:
    '"Helvetica Neue", "Whitney", "Helvetica Neue", Arial, sans-serif',
  fontBody: '"Whitney", "Helvetica Neue", Arial, sans-serif',
};

const meta: Meta<typeof WThemeProvider> = {
  title: 'Components/ThemeProvider',
  component: WThemeProvider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Runtime brand theme injection via CSS custom properties. Wraps any content and overrides brand colours and fonts for all child components.

**What it controls:**
- Primary colour palette (hover, active, light, alpha variants)
- Heading and body font families

**What stays fixed:** Functional colours (success, warning, error) and neutrals are not theme-swappable.

Pass a \`BrandTheme\` object to the \`theme\` prop. Defaults to the theme.
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof WThemeProvider>;

export const Default: Story = {
  render: () => ({
    components: { WThemeProvider, WButton, WInput, WLink },
    template: `
      <WThemeProvider>
        <div style="display: flex; flex-direction: column; gap: 16px; max-width: 400px;">
          <h3>Default theme (default)</h3>
          <WButton variant="primary">Primary button</WButton>
          <WButton variant="outline">Outline button</WButton>
          <WInput label="Email" placeholder="you@example.com" />
          <WLink href="#">Standalone link</WLink>
        </div>
      </WThemeProvider>
    `,
  }),
};

export const AlternateTheme: Story = {
  render: () => ({
    components: { WThemeProvider, WButton, WInput, WLink },
    setup() {
      return { alternateTheme };
    },
    template: `
      <WThemeProvider :theme="alternateTheme">
        <div style="display: flex; flex-direction: column; gap: 16px; max-width: 400px;">
          <h3>Alternate brand theme</h3>
          <WButton variant="primary">Primary button</WButton>
          <WButton variant="outline">Outline button</WButton>
          <WInput label="Email" placeholder="you@example.com" />
          <WLink href="#">Standalone link</WLink>
        </div>
      </WThemeProvider>
    `,
  }),
};

export const SideBySide: Story = {
  render: () => ({
    components: { WThemeProvider, WButton, WInput },
    setup() {
      return { defaultTheme, solarTheme, tradeProTheme };
    },
    template: `
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 32px;">
        <WThemeProvider :theme="defaultTheme">
          <div style="display: flex; flex-direction: column; gap: 12px; padding: 24px; border: 1px solid #e5e7eb; border-radius: 8px;">
            <h3 style="margin: 0;">Bricks</h3>
            <WButton variant="primary">Primary</WButton>
            <WButton variant="outline">Outline</WButton>
            <WInput label="Search" placeholder="Find products" />
          </div>
        </WThemeProvider>

        <WThemeProvider :theme="solarTheme">
          <div style="display: flex; flex-direction: column; gap: 12px; padding: 24px; border: 1px solid #e5e7eb; border-radius: 8px;">
            <h3 style="margin: 0;">Solar</h3>
            <WButton variant="primary">Primary</WButton>
            <WButton variant="outline">Outline</WButton>
            <WInput label="Search" placeholder="Find products" />
          </div>
        </WThemeProvider>

        <WThemeProvider :theme="tradeProTheme">
          <div style="display: flex; flex-direction: column; gap: 12px; padding: 24px; border: 1px solid #e5e7eb; border-radius: 8px;">
            <h3 style="margin: 0;">TradePro</h3>
            <WButton variant="primary">Primary</WButton>
            <WButton variant="outline">Outline</WButton>
            <WInput label="Search" placeholder="Find products" />
          </div>
        </WThemeProvider>
      </div>
    `,
  }),
};

export const ThemeSwitcher: Story = {
  render: () => ({
    components: { WThemeProvider, WButton, WInput, WBanner },
    setup() {
      const themes: Record<string, BrandTheme> = {
        default: defaultTheme,
        solar: solarTheme,
        tradepro: tradeProTheme,
        alternate: alternateTheme,
      };
      const activeThemeName = ref('default');
      const activeTheme = ref<BrandTheme>(defaultTheme);

      function switchTheme(name: string) {
        activeThemeName.value = name;
        activeTheme.value = themes[name];
      }

      return { activeTheme, activeThemeName, switchTheme };
    },
    template: `
      <div>
        <div style="margin-bottom: 24px; display: flex; gap: 8px;">
          <button
            v-for="name in ['default', 'solar', 'tradepro', 'alternate']"
            :key="name"
            @click="switchTheme(name)"
            :style="{
              padding: '8px 16px',
              border: '2px solid ' + (activeThemeName === name ? '#004E9B' : '#d1d5db'),
              borderRadius: '4px',
              background: activeThemeName === name ? '#dce8f5' : '#fff',
              cursor: 'pointer',
              fontWeight: activeThemeName === name ? '600' : '400',
            }"
          >
            {{ name }}
          </button>
        </div>

        <WThemeProvider :theme="activeTheme">
          <div style="display: flex; flex-direction: column; gap: 16px; max-width: 500px;">
            <WBanner variant="info">
              Active theme: <strong>{{ activeThemeName }}</strong>
            </WBanner>
            <WButton variant="primary">Add to basket</WButton>
            <WButton variant="outline">Continue shopping</WButton>
            <WInput label="Promo code" placeholder="Enter code" />
          </div>
        </WThemeProvider>
      </div>
    `,
  }),
};
