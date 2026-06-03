import type { Preview } from '@storybook/vue3-vite';

// Import component styles
import '../packages/core/src/styles/styleguide.scss';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    a11y: {
      context: '#storybook-root',
      config: {},
      options: {},
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'error',
    },
    backgrounds: {
      options: {
        light: { name: 'light', value: '#ffffff' },
        dark: { name: 'dark', value: '#1a1a1a' },
      },
    },
    viewport: {},
  },
  initialGlobals: {
    backgrounds: {
      value: 'light',
    },
  },
};

export default preview;
