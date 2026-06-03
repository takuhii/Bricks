export interface BrandTheme {
  // Primary brand colour and its variants
  colorPrimary: string;
  colorPrimaryDark: string;
  colorPrimaryLight: string;

  // Pre-computed derived brand colours
  // (Sass can't run darken/rgba on CSS vars at compile time)
  colorPrimaryActive: string; // darkened primary-dark, used for :active states
  colorPrimaryLightBg: string; // lightened primary-light, used for info backgrounds
  colorPrimaryAlpha10: string; // primary at ~10% opacity, used for focus rings
  colorPrimaryAlpha15: string; // primary at ~15% opacity, used for focus shadows
  colorPrimaryAlpha8: string; // primary at ~8% opacity, used for selected backgrounds

  // Font families
  fontHeading: string;
  fontBody: string;
}
