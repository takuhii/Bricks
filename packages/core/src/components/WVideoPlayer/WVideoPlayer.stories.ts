import WVideoPlayer from './WVideoPlayer.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * ## WVideoPlayer
 *
 * HTML5 video player with custom controls overlay, progress bar,
 * volume toggle, fullscreen, and aspect ratio support.
 */
const meta: Meta<typeof WVideoPlayer> = {
  title: 'Components/VideoPlayer',
  component: WVideoPlayer,
  tags: ['autodocs'],
  argTypes: {
    src: { control: 'text' },
    poster: { control: 'text' },
    autoplay: { control: 'boolean' },
    muted: { control: 'boolean' },
    loop: { control: 'boolean' },
    preload: { control: 'select', options: ['auto', 'metadata', 'none'] },
    controls: { control: 'boolean' },
    aspectRatio: { control: 'select', options: ['16:9', '4:3', '1:1'] },
  },
};

export default meta;
type Story = StoryObj<typeof WVideoPlayer>;

export const Default: Story = {
  args: {
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    poster:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
  },
};

export const Square: Story = {
  args: {
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    aspectRatio: '1:1',
  },
};

export const AutoplayMuted: Story = {
  args: {
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    autoplay: true,
    muted: true,
    loop: true,
  },
};

export const NoControls: Story = {
  args: {
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    controls: false,
    autoplay: true,
    muted: true,
    loop: true,
  },
};

export const FourByThree: Story = {
  args: {
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    aspectRatio: '4:3',
  },
};

export const MobileViewport: Story = {
  args: {
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    poster:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
  },
  parameters: {
    viewport: { defaultViewport: 'mobile' },
  },
};
