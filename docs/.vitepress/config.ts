import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Bricks',
  description: 'Documentation for the Bricks Vue 3 component library',

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Architecture', link: '/architecture/overview' },
      { text: 'Components', link: '/components/' },
      { text: 'Design Tokens', link: '/tokens/' },
      { text: 'Storybook', link: 'https://localhost:6006/', target: '_blank' },
    ],

    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Installation', link: '/guide/installation' },
          { text: 'Theming', link: '/guide/theming' },
          { text: 'Figma Plugin', link: '/guide/figma-plugin' },
          { text: 'Contributing', link: '/guide/contributing' },
        ],
      },
      {
        text: 'Architecture',
        items: [
          { text: 'Overview', link: '/architecture/overview' },
          { text: 'Package Structure', link: '/architecture/packages' },
          { text: 'Build Pipeline', link: '/architecture/build' },
          { text: 'Testing Strategy', link: '/architecture/testing' },
        ],
      },
      {
        text: 'Design Tokens',
        items: [
          { text: 'Overview', link: '/tokens/' },
          { text: 'Colours', link: '/tokens/colours' },
          { text: 'Spacing', link: '/tokens/spacing' },
          { text: 'Typography', link: '/tokens/typography' },
        ],
      },
      {
        text: 'Decisions',
        items: [
          { text: 'ADR Index', link: '/decisions/' },
        ],
      },
      {
        text: 'Components',
        items: [
          { text: 'Overview', link: '/components/' },
          { text: 'WGrid', link: '/components/grid' },
          { text: 'WProductGrid', link: '/components/product-grid' },
        ],
      },
    ],

    search: {
      provider: 'local',
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/your-org/bricks' },
    ],
  },
});
