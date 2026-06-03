// JS version of vrt.config.ts for environments without TypeScript loaders (CI)
/** @type {import('./packages/vrt/src/types').VRTConfig} */
export default {
  baselineDir: '__screenshots__',
  viewport: { width: 1280, height: 720 },
  threshold: 0.05,
  storybookCommand: 'yarn dev',
  storybookUrl: 'http://localhost:6006',
  serverTimeout: 60000,
  renderTimeout: 30000,
  networkIdleTimeout: 500,
  dockerImage: 'mcr.microsoft.com/playwright:v1.60.0-noble',
  sharedDependencyPaths: [
    'packages/tokens/',
    'packages/core/src/styles/',
    'packages/core/src/themes/',
    'packages/core/src/composables/',
  ],
  s3: {
    bucket: process.env.VRT_S3_BUCKET ?? 'bricks-vrt-baselines',
    prefix: 'baselines/',
    region: process.env.AWS_REGION ?? 'eu-west-1',
    cacheDir: '.vrt-cache',
  },
  stories: {
    'components-button--loading': { threshold: 0.5 },
    'components-cloudinary--video': { threshold: 1 },
    'components-cloudinary--video-with-poster': { threshold: 1 },
    'components-iconbutton--states': { threshold: 0.5 },
    'components-themeprovider--side-by-side': { threshold: 15 },
    'components-themeprovider--theme-switcher': { threshold: 1 },
  },
};
