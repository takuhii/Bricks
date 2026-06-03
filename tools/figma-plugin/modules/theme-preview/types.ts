/** Brand theme definition */
export interface BrandTheme {
  id: string;
  name: string;
  colors: {
    '--brand-primary': string;
    '--brand-primary-dark': string;
    '--brand-primary-light': string;
    '--brand-primary-active': string;
    '--brand-primary-light-bg': string;
    '--brand-primary-a10': string;
    '--brand-primary-a15': string;
    '--brand-primary-a08': string;
  };
  fonts?: {
    '--font-heading'?: string;
    '--font-body'?: string;
  };
}
