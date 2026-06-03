/**
 * Centralised type exports for @takuhii/bricks-core.
 *
 * Import types from here instead of individual .vue files:
 *   import type { ButtonVariant, InputProps } from '@takuhii/bricks-core/types'
 *
 * All types are also re-exported from the main entry point.
 */

// Composables
export type { CloudinaryConfig } from './composables/useCloudinaryProvider';
export type {
  UseCarouselOptions,
  UseCarouselReturn,
} from './composables/useCarousel';
export type {
  UsePriceOptions,
  UsePriceReturn,
  VatPriority as UsePriceVatPriority,
} from './composables/usePrice';

// Actions
export type {
  IconLinkProps,
  IconLinkPosition,
  IconLinkSize,
} from './components/WIconLink/WIconLink.vue';

// Forms
export type {
  InputProps,
  InputType,
  InputSize,
  InputState,
} from './components/WInput/WInput.vue';
export type {
  TextareaProps,
  TextareaSize,
  TextareaState,
  TextareaResize,
} from './components/WTextarea/WTextarea.vue';
export type {
  SelectProps,
  SelectOption,
  SelectSize,
  SelectState,
} from './components/WSelect/WSelect.vue';
export type { RadioProps, RadioSize } from './components/WRadio/WRadio.vue';
export type {
  RadioGroupProps,
  RadioGroupOrientation,
  RadioGroupSize,
} from './components/WRadioGroup/WRadioGroup.vue';
export type { SliderProps, SliderSize } from './components/WSlider/WSlider.vue';
export type { SwitchProps, SwitchSize } from './components/WSwitch/WSwitch.vue';
export type {
  QuantitySelectorProps,
  QuantitySelectorSize,
} from './components/WQuantitySelector/WQuantitySelector.vue';
export type { SearchProps } from './components/WSearch/WSearch.vue';
export type { NewsletterProps } from './components/WNewsletter/WNewsletter.vue';

// Layout
export type {
  TabsProps,
  TabsSize,
  TabsDistribution,
  TabItem,
} from './components/WTabs/WTabs.vue';
export type {
  PaginationProps,
  PaginationSize,
} from './components/WPagination/WPagination.vue';

// Content
export type {
  TextBlockProps,
  TextBlockElement,
  TextBlockSize,
  TextBlockWeight,
  TextBlockAlign,
  TextBlockTransform,
} from './components/WTextBlock/WTextBlock.vue';
export type {
  TitleBarProps,
  TitleBarHeadingLevel,
  TitleBarSize,
} from './components/WTitleBar/WTitleBar.vue';
export type { ScreenReaderOnlyProps } from './components/WScreenReaderOnly/WScreenReaderOnly.vue';
export type {
  VideoPlayerProps,
  VideoPreload,
} from './components/WVideoPlayer/WVideoPlayer.vue';
export type {
  CarouselProps,
  CarouselPerView,
} from './components/WCarousel/WCarousel.vue';
export type {
  ImageGalleryProps,
  GalleryImage,
} from './components/WImageGallery/WImageGallery.vue';

// Media
export type {
  CloudinaryProps,
  CloudinaryFormat,
  CloudinaryQuality,
  CloudinaryResourceType,
} from './components/WCloudinary/WCloudinary.vue';
export type {
  CloudinaryGalleryProps,
  CloudinaryGalleryImage,
} from './components/WCloudinaryGallery/WCloudinaryGallery.vue';
export type {
  LogoProps,
  LogoSize,
  LogoVariant,
} from './components/WLogo/WLogo.vue';

// Feedback
export type { ToastProps, ToastIntent } from './components/WToast/WToast.vue';
export type {
  TooltipProps,
  TooltipPlacement,
  TooltipTrigger,
} from './components/WTooltip/WTooltip.vue';
export type {
  TagManagerProps,
  TagManagerProvider,
} from './components/WTagManager/WTagManager.vue';

// Navigation
export type {
  HeaderProps,
  HeaderAction,
} from './components/WHeader/WHeader.vue';
export type {
  FooterProps,
  FooterColumn,
  FooterLink,
  FooterSocialLink,
  FooterPaymentIcon,
} from './components/WFooter/WFooter.vue';
export type {
  MegaNavProps,
  MegaNavItem,
  MegaNavGroup,
  MegaNavLink,
  MegaNavFeatured,
} from './components/WMegaNav/WMegaNav.vue';
export type {
  ToolbarProps,
  ToolbarItem,
  ToolbarVariant,
} from './components/WToolbar/WToolbar.vue';

// Commerce
export type {
  PriceBlockProps,
  PriceBlockSize,
  VatPriority,
} from './components/WPriceBlock/WPriceBlock.vue';
export type {
  RatingStarsProps,
  RatingStarsSize,
} from './components/WRatingStars/WRatingStars.vue';
export type {
  ProductCardProps,
  ProductCardVariant,
} from './components/WProductCard/WProductCard.vue';
export type {
  CategoryBubbleProps,
  CategoryBubbleSize,
} from './components/WCategoryBubble/WCategoryBubble.vue';

// Promotional
export type {
  HomepageHeroProps,
  HeroColumns,
} from './components/WHomepageHero/WHomepageHero.vue';
export type {
  ContentStripProps,
  ContentStripColumns,
} from './components/WContentStrip/WContentStrip.vue';
export type {
  ContentPanelProps,
  ContentPanelVariant,
} from './components/WContentPanel/WContentPanel.vue';
export type {
  PromoGridProps,
  PromoGridLayout,
} from './components/WPromoGrid/WPromoGrid.vue';
export type { PromoItemProps } from './components/WPromoItem/WPromoItem.vue';
export type {
  StickyBannerProps,
  StickyBannerVariant,
} from './components/WStickyBanner/WStickyBanner.vue';
export type {
  USPBarProps,
  USPBarItem,
  USPBarVariant,
} from './components/WUSPBar/WUSPBar.vue';
export type {
  BackToTopProps,
  BackToTopSize,
  BackToTopVariant,
} from './components/WBackToTop/WBackToTop.vue';
export type {
  StatusLinkProps,
  StatusLinkState,
} from './components/WStatusLink/WStatusLink.vue';
