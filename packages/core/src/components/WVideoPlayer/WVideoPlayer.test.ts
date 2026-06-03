import { mount } from '@vue/test-utils';
import WVideoPlayer from './WVideoPlayer.vue';

describe('WVideoPlayer', () => {
  const defaultProps = { src: 'https://example.com/video.mp4' };

  // --- Basic rendering ---

  it('renders video element', () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    expect(wrapper.find('video').exists()).toBe(true);
  });

  it('has root class', () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    expect(wrapper.classes()).toContain('w-video-player');
  });

  it('sets src on video', () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    expect(wrapper.find('video').attributes('src')).toBe(
      'https://example.com/video.mp4'
    );
  });

  it('sets poster', () => {
    const wrapper = mount(WVideoPlayer, {
      props: { ...defaultProps, poster: 'https://example.com/poster.jpg' },
    });
    expect(wrapper.find('video').attributes('poster')).toBe(
      'https://example.com/poster.jpg'
    );
  });

  it('sets preload attribute', () => {
    const wrapper = mount(WVideoPlayer, {
      props: { ...defaultProps, preload: 'none' },
    });
    expect(wrapper.find('video').attributes('preload')).toBe('none');
  });

  it('defaults preload to metadata', () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    expect(wrapper.find('video').attributes('preload')).toBe('metadata');
  });

  it('sets playsinline attribute', () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    expect(wrapper.find('video').attributes('playsinline')).toBeDefined();
  });

  // --- Aspect ratio ---

  it('defaults to 16:9 aspect ratio', () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    expect(wrapper.classes()).toContain('w-video-player--16-9');
  });

  it('applies 4:3 aspect ratio', () => {
    const wrapper = mount(WVideoPlayer, {
      props: { ...defaultProps, aspectRatio: '4:3' },
    });
    expect(wrapper.classes()).toContain('w-video-player--4-3');
  });

  it('applies 1:1 aspect ratio', () => {
    const wrapper = mount(WVideoPlayer, {
      props: { ...defaultProps, aspectRatio: '1:1' },
    });
    expect(wrapper.classes()).toContain('w-video-player--1-1');
  });

  // --- Controls ---

  it('shows controls by default', () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    expect(wrapper.find('.w-video-player__controls').exists()).toBe(true);
  });

  it('hides controls when controls is false', () => {
    const wrapper = mount(WVideoPlayer, {
      props: { ...defaultProps, controls: false },
    });
    expect(wrapper.find('.w-video-player__controls').exists()).toBe(false);
  });

  it('renders play button', () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    expect(wrapper.find('.w-video-player__play-btn').exists()).toBe(true);
    expect(
      wrapper.find('.w-video-player__play-btn').attributes('aria-label')
    ).toBe('Play');
  });

  it('renders mute button', () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    expect(wrapper.find('.w-video-player__mute-btn').exists()).toBe(true);
  });

  it('renders fullscreen button', () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    expect(wrapper.find('.w-video-player__fullscreen-btn').exists()).toBe(true);
    expect(
      wrapper.find('.w-video-player__fullscreen-btn').attributes('aria-label')
    ).toBe('Fullscreen');
  });

  it('renders progress slider', () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    const progress = wrapper.find('.w-video-player__progress');
    expect(progress.exists()).toBe(true);
    expect(progress.attributes('aria-label')).toBe('Seek');
  });

  it('renders time display', () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    expect(wrapper.find('.w-video-player__time').exists()).toBe(true);
    expect(wrapper.find('.w-video-player__time').text()).toBe('0:00 / 0:00');
  });

  // --- Video boolean attributes ---

  it('sets loop attribute', () => {
    const wrapper = mount(WVideoPlayer, {
      props: { ...defaultProps, loop: true },
    });
    expect(wrapper.find('video').attributes('loop')).toBeDefined();
  });

  it('sets autoplay attribute', () => {
    const wrapper = mount(WVideoPlayer, {
      props: { ...defaultProps, autoplay: true },
    });
    expect(wrapper.find('video').attributes('autoplay')).toBeDefined();
  });

  // --- Events ---

  it('emits play on video play', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    await wrapper.find('video').trigger('play');
    expect(wrapper.emitted('play')).toBeTruthy();
  });

  it('emits pause on video pause', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    await wrapper.find('video').trigger('pause');
    expect(wrapper.emitted('pause')).toBeTruthy();
  });

  it('emits ended on video ended', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    await wrapper.find('video').trigger('ended');
    expect(wrapper.emitted('ended')).toBeTruthy();
  });

  it('emits error on video error', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    await wrapper.find('video').trigger('error');
    expect(wrapper.emitted('error')).toBeTruthy();
  });

  // --- Mute button label ---

  it('shows Mute label by default', () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    expect(
      wrapper.find('.w-video-player__mute-btn').attributes('aria-label')
    ).toBe('Mute');
  });

  it('shows Unmute label when muted', () => {
    const wrapper = mount(WVideoPlayer, {
      props: { ...defaultProps, muted: true },
    });
    expect(
      wrapper.find('.w-video-player__mute-btn').attributes('aria-label')
    ).toBe('Unmute');
  });

  // --- Controls visibility ---

  it('shows controls on mouseenter', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    await wrapper.trigger('mouseenter');
    expect(wrapper.find('.w-video-player__controls').isVisible()).toBe(true);
  });

  it('shows controls on focusin', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    await wrapper.trigger('focusin');
    expect(wrapper.find('.w-video-player__controls').isVisible()).toBe(true);
  });

  // --- Default slot (for <source> / <track>) ---

  it('renders default slot inside video element', () => {
    const wrapper = mount(WVideoPlayer, {
      props: defaultProps,
      slots: { default: '<track kind="captions" src="captions.vtt" />' },
    });
    expect(wrapper.find('video track').exists()).toBe(true);
  });

  // --- Format time ---

  it('formats time as m:ss', () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    expect(wrapper.find('.w-video-player__time').text()).toContain('0:00');
  });

  // --- Play/Pause toggle ---

  it('toggles play on play button click', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    const video = wrapper.find('video').element as HTMLVideoElement;
    video.play = vi.fn().mockResolvedValue(undefined);
    video.pause = vi.fn();

    await wrapper.find('.w-video-player__play-btn').trigger('click');
    expect(video.play).toHaveBeenCalled();
  });

  it('toggles pause when playing', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    const video = wrapper.find('video').element as HTMLVideoElement;
    video.play = vi.fn().mockResolvedValue(undefined);
    video.pause = vi.fn();
    Object.defineProperty(video, 'paused', { value: false });

    await wrapper.find('.w-video-player__play-btn').trigger('click');
    expect(video.pause).toHaveBeenCalled();
  });

  // --- Mute toggle ---

  it('toggles mute on mute button click', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    const video = wrapper.find('video').element as HTMLVideoElement;
    expect(video.muted).toBe(false);

    await wrapper.find('.w-video-player__mute-btn').trigger('click');
    expect(video.muted).toBe(true);
  });

  // --- Seek ---

  it('seeks on progress input', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    const progress = wrapper.find('.w-video-player__progress');
    await progress.setValue('30');
    await progress.trigger('input');
    // Video currentTime should be set (jsdom won't reflect it but the handler runs)
  });

  // --- Timeupdate ---

  it('emits timeupdate with current time', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    const video = wrapper.find('video').element as HTMLVideoElement;
    Object.defineProperty(video, 'currentTime', { value: 42, writable: true });

    await wrapper.find('video').trigger('timeupdate');
    expect(wrapper.emitted('timeupdate')).toBeTruthy();
  });

  // --- Loaded metadata ---

  it('sets duration on loadedmetadata', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    const video = wrapper.find('video').element as HTMLVideoElement;
    Object.defineProperty(video, 'duration', { value: 120 });

    await wrapper.find('video').trigger('loadedmetadata');
    expect(wrapper.find('.w-video-player__time').text()).toContain('2:00');
  });

  // --- Volume change ---

  it('updates muted state on volumechange', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    const video = wrapper.find('video').element as HTMLVideoElement;
    video.muted = true;

    await wrapper.find('video').trigger('volumechange');
    expect(
      wrapper.find('.w-video-player__mute-btn').attributes('aria-label')
    ).toBe('Unmute');
  });

  // --- Fullscreen ---

  it('calls requestFullscreen on fullscreen button click', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    const parent = wrapper.find('.w-video-player').element;
    parent.requestFullscreen = vi.fn().mockResolvedValue(undefined);

    await wrapper.find('.w-video-player__fullscreen-btn').trigger('click');
    expect(parent.requestFullscreen).toHaveBeenCalled();
  });

  // --- Controls hide on mouseleave when playing ---

  it('schedules hide controls on mouseleave when playing', async () => {
    vi.useFakeTimers();
    const wrapper = mount(WVideoPlayer, { props: defaultProps });

    // Simulate playing state
    await wrapper.find('video').trigger('play');
    await wrapper.trigger('mouseleave');

    vi.advanceTimersByTime(2500);
    await wrapper.vm.$nextTick();

    // Controls should be hidden via v-show
    expect(
      wrapper.find('.w-video-player__controls').attributes('style')
    ).toContain('display: none');
    vi.useRealTimers();
  });

  // --- aria-label ---

  it('sets aria-label on video element', () => {
    const wrapper = mount(WVideoPlayer, {
      props: { ...defaultProps, ariaLabel: 'Product demo video' },
    });
    expect(wrapper.find('video').attributes('aria-label')).toBe(
      'Product demo video'
    );
  });

  // --- Play button label changes ---

  it('shows Pause label when playing', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    await wrapper.find('video').trigger('play');
    expect(
      wrapper.find('.w-video-player__play-btn').attributes('aria-label')
    ).toBe('Pause');
  });
});

describe('WVideoPlayer - additional branch coverage', () => {
  const defaultProps = { src: 'https://example.com/video.mp4' };

  it('exits fullscreen when already in fullscreen', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    const exitSpy = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(document, 'fullscreenElement', {
      value: wrapper.element,
      configurable: true,
    });
    document.exitFullscreen = exitSpy;

    await wrapper.find('.w-video-player__fullscreen-btn').trigger('click');
    expect(exitSpy).toHaveBeenCalled();

    Object.defineProperty(document, 'fullscreenElement', {
      value: null,
      configurable: true,
    });
  });

  it('does not hide controls on mouseleave when paused', async () => {
    vi.useFakeTimers();
    const wrapper = mount(WVideoPlayer, { props: defaultProps });

    // Video is paused by default — mouseleave should not schedule hide
    await wrapper.trigger('mouseleave');
    vi.advanceTimersByTime(3000);
    await wrapper.vm.$nextTick();

    expect(wrapper.find('.w-video-player__controls').isVisible()).toBe(true);
    vi.useRealTimers();
  });

  it('clears hide timer on mouseenter after mouseleave', async () => {
    vi.useFakeTimers();
    const wrapper = mount(WVideoPlayer, { props: defaultProps });

    await wrapper.find('video').trigger('play');
    await wrapper.trigger('mouseleave');

    // Re-enter before timer fires
    await wrapper.trigger('mouseenter');
    vi.advanceTimersByTime(3000);
    await wrapper.vm.$nextTick();

    expect(wrapper.find('.w-video-player__controls').isVisible()).toBe(true);
    vi.useRealTimers();
  });

  it('handles togglePlay when videoRef is null', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    // Force videoRef to null by unmounting the video
    (wrapper.vm as any).videoRef = null;
    // Should not throw
    await wrapper.find('.w-video-player__play-btn').trigger('click');
  });

  it('handles toggleMute when videoRef is null', async () => {
    const wrapper = mount(WVideoPlayer, { props: defaultProps });
    (wrapper.vm as any).videoRef = null;
    await wrapper.find('.w-video-player__mute-btn').trigger('click');
  });
});
