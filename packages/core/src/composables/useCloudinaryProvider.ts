import { inject, provide, type InjectionKey } from 'vue';

export interface CloudinaryConfig {
  /** Default Cloudinary cloud name used by all WCloudinary instances */
  cloudName: string;
  /** Default format applied to all resources */
  defaultFormat?: 'auto' | 'webp' | 'jpg' | 'png';
  /** Default quality applied to all resources */
  defaultQuality?:
    | 'auto'
    | 'auto:best'
    | 'auto:good'
    | 'auto:eco'
    | 'auto:low'
    | number;
}

export const CLOUDINARY_CONFIG_KEY: InjectionKey<CloudinaryConfig> =
  Symbol('cloudinary-config');

/**
 * Provide global Cloudinary configuration to all descendant WCloudinary components.
 * Call this in your App.vue or layout component setup.
 *
 * @example
 * ```ts
 * // App.vue
 * import { provideCloudinaryConfig } from '@takuhii/bricks-core'
 *
 * provideCloudinaryConfig({
 *   cloudName: 'your-cloud',
 *   defaultFormat: 'auto',
 *   defaultQuality: 'auto'
 * })
 * ```
 */
export function provideCloudinaryConfig(config: CloudinaryConfig): void {
  provide(CLOUDINARY_CONFIG_KEY, config);
}

/**
 * Inject the global Cloudinary configuration.
 * Used internally by WCloudinary — you typically don't need this directly.
 */
export function useCloudinaryConfig(): CloudinaryConfig | undefined {
  return inject(CLOUDINARY_CONFIG_KEY, undefined);
}
