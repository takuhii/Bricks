<template>
  <div
    :class="componentClasses"
    @mouseenter="showControls"
    @mouseleave="scheduleHideControls"
    @focusin="showControls"
    @focusout="scheduleHideControls"
  >
    <video
      ref="videoRef"
      class="w-video-player__video"
      :src="src"
      :poster="poster"
      :autoplay="autoplay"
      :muted="muted"
      :loop="loop"
      :preload="preload"
      :aria-label="ariaLabel"
      playsinline
      @timeupdate="onTimeUpdate"
      @loadedmetadata="onLoadedMetadata"
      @play="onPlay"
      @pause="onPause"
      @ended="onEnded"
      @volumechange="onVolumeChange"
      @error="$emit('error', $event)"
    >
      <slot />
    </video>

    <!-- Controls overlay -->
    <div
      v-if="controls"
      v-show="controlsVisible"
      class="w-video-player__controls"
    >
      <!-- Play / Pause -->
      <button
        class="w-video-player__btn w-video-player__play-btn"
        :aria-label="isPlaying ? 'Pause' : 'Play'"
        @click="togglePlay"
      >
        {{ isPlaying ? '⏸' : '▶' }}
      </button>

      <!-- Progress -->
      <div class="w-video-player__progress-wrapper">
        <input
          type="range"
          class="w-video-player__progress"
          min="0"
          :max="duration"
          :value="currentTime"
          step="0.1"
          aria-label="Seek"
          @input="onSeek"
        />
      </div>

      <!-- Time display -->
      <span class="w-video-player__time">
        {{ formatTime(currentTime) }} / {{ formatTime(duration) }}
      </span>

      <!-- Mute -->
      <button
        class="w-video-player__btn w-video-player__mute-btn"
        :aria-label="isMuted ? 'Unmute' : 'Mute'"
        @click="toggleMute"
      >
        {{ isMuted ? '🔇' : '🔊' }}
      </button>

      <!-- Fullscreen -->
      <button
        class="w-video-player__btn w-video-player__fullscreen-btn"
        aria-label="Fullscreen"
        @click="toggleFullscreen"
      >
        ⛶
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onUnmounted } from 'vue';

export type VideoPreload = 'auto' | 'metadata' | 'none';

export interface VideoPlayerProps {
  /** Video source URL */
  src: string;
  /** Poster image URL */
  poster?: string;
  /** Autoplay */
  autoplay?: boolean;
  /** Muted */
  muted?: boolean;
  /** Loop */
  loop?: boolean;
  /** Preload strategy */
  preload?: VideoPreload;
  /** Show custom controls */
  controls?: boolean;
  /** Aspect ratio class */
  aspectRatio?: '16:9' | '4:3' | '1:1';
  /** Accessible label for the video */
  ariaLabel?: string;
}

const props = withDefaults(defineProps<VideoPlayerProps>(), {
  autoplay: false,
  muted: false,
  loop: false,
  preload: 'metadata',
  controls: true,
  aspectRatio: '16:9',
});

const emit = defineEmits<{
  play: [];
  pause: [];
  ended: [];
  timeupdate: [time: number];
  error: [event: Event];
}>();

const videoRef = ref<HTMLVideoElement | null>(null);
const isPlaying = ref(false);
const isMuted = ref(props.muted);
const currentTime = ref(0);
const duration = ref(0);
const controlsVisible = ref(true);
let hideTimer: ReturnType<typeof setTimeout> | undefined;

const componentClasses = computed(() => [
  'w-video-player',
  `w-video-player--${props.aspectRatio.replace(':', '-')}`,
]);

const togglePlay = () => {
  if (!videoRef.value) return;
  if (videoRef.value.paused) {
    videoRef.value.play();
  } else {
    videoRef.value.pause();
  }
};

const toggleMute = () => {
  if (!videoRef.value) return;
  videoRef.value.muted = !videoRef.value.muted;
};

const toggleFullscreen = () => {
  const el = videoRef.value?.parentElement;
  if (!el) return;
  if (document.fullscreenElement) {
    document.exitFullscreen();
  } else {
    el.requestFullscreen?.();
  }
};

const onSeek = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (videoRef.value) {
    videoRef.value.currentTime = Number(target.value);
  }
};

const onTimeUpdate = () => {
  if (videoRef.value) {
    currentTime.value = videoRef.value.currentTime;
    emit('timeupdate', currentTime.value);
  }
};

const onLoadedMetadata = () => {
  if (videoRef.value) {
    duration.value = videoRef.value.duration;
  }
};

const onPlay = () => {
  isPlaying.value = true;
  emit('play');
};
const onPause = () => {
  isPlaying.value = false;
  emit('pause');
};
const onEnded = () => {
  isPlaying.value = false;
  emit('ended');
};
const onVolumeChange = () => {
  if (videoRef.value) isMuted.value = videoRef.value.muted;
};

const showControls = () => {
  clearTimeout(hideTimer);
  controlsVisible.value = true;
};

const scheduleHideControls = () => {
  if (isPlaying.value) {
    hideTimer = setTimeout(() => {
      controlsVisible.value = false;
    }, 2500);
  }
};

const formatTime = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

onUnmounted(() => clearTimeout(hideTimer));

defineExpose({
  play: () => videoRef.value?.play(),
  pause: () => videoRef.value?.pause(),
});
</script>
