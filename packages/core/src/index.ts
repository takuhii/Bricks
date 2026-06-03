import './styles/reset.scss';
import './styles/styleguide.scss';
import WAccordion from './components/WAccordion/WAccordion.vue';
import WAccordionGroup from './components/WAccordionGroup/WAccordionGroup.vue';
import WAccordionItem from './components/WAccordionItem/WAccordionItem.vue';
import WBackToTop from './components/WBackToTop/WBackToTop.vue';
import WBanner from './components/WBanner/WBanner.vue';
import WBreadcrumbs from './components/WBreadcrumbs/WBreadcrumbs.vue';
import WButton from './components/WButton/WButton.vue';
import WCard from './components/WCard/WCard.vue';
import WCarousel from './components/WCarousel/WCarousel.vue';
import WCategoryBubble from './components/WCategoryBubble/WCategoryBubble.vue';
import WCheckbox from './components/WCheckbox/WCheckbox.vue';
import WCloudinary from './components/WCloudinary/WCloudinary.vue';
import WCloudinaryGallery from './components/WCloudinaryGallery/WCloudinaryGallery.vue';
import WContentPanel from './components/WContentPanel/WContentPanel.vue';
import WContentStrip from './components/WContentStrip/WContentStrip.vue';
import WDivider from './components/WDivider/WDivider.vue';
import WDrawer from './components/WDrawer/WDrawer.vue';
import WFieldset from './components/WFieldset/WFieldset.vue';
import WFilterSidebar from './components/WFilterSidebar/WFilterSidebar.vue';
import WFlag from './components/WFlag/WFlag.vue';
import WFooter from './components/WFooter/WFooter.vue';
import WForm from './components/WForm/WForm.vue';
import WFormActions from './components/WFormActions/WFormActions.vue';
import WFormFieldGroup from './components/WFormFieldGroup/WFormFieldGroup.vue';
import WGrid from './components/WGrid/WGrid.vue';
import WGridItem from './components/WGridItem/WGridItem.vue';
import WGridLayout from './components/WGridLayout/WGridLayout.vue';
import WHeader from './components/WHeader/WHeader.vue';
import WHomepageHero from './components/WHomepageHero/WHomepageHero.vue';
import WIconButton from './components/WIconButton/WIconButton.vue';
import WIconLink from './components/WIconLink/WIconLink.vue';
import WIcons from './components/WIcons/WIcons.vue';
import WImage from './components/WImage/WImage.vue';
import WImageGallery from './components/WImageGallery/WImageGallery.vue';
import WInput from './components/WInput/WInput.vue';
import WLink from './components/WLink/WLink.vue';
import WLogo from './components/WLogo/WLogo.vue';
import WMegaNav from './components/WMegaNav/WMegaNav.vue';
import WMenu from './components/WMenu/WMenu.vue';
import WMessages from './components/WMessages/WMessages.vue';
import WModal from './components/WModal/WModal.vue';
import WNewsletter from './components/WNewsletter/WNewsletter.vue';
import WOrderedList from './components/WOrderedList/WOrderedList.vue';
import WPageTitle from './components/WPageTitle/WPageTitle.vue';
import WPagination from './components/WPagination/WPagination.vue';
import WPriceBlock from './components/WPriceBlock/WPriceBlock.vue';
import WProductCard from './components/WProductCard/WProductCard.vue';
import WProductGrid from './components/WProductGrid/WProductGrid.vue';
import WPromoGrid from './components/WPromoGrid/WPromoGrid.vue';
import WPromoItem from './components/WPromoItem/WPromoItem.vue';
import WQuantitySelector from './components/WQuantitySelector/WQuantitySelector.vue';
import WRadio from './components/WRadio/WRadio.vue';
import WRadioGroup from './components/WRadioGroup/WRadioGroup.vue';
import WRatingStars from './components/WRatingStars/WRatingStars.vue';
import WScreenReaderOnly from './components/WScreenReaderOnly/WScreenReaderOnly.vue';
import WSearch from './components/WSearch/WSearch.vue';
import WSelect from './components/WSelect/WSelect.vue';
import WSlider from './components/WSlider/WSlider.vue';
import WStatusLink from './components/WStatusLink/WStatusLink.vue';
import WStickyBanner from './components/WStickyBanner/WStickyBanner.vue';
import WSwitch from './components/WSwitch/WSwitch.vue';
import WTabs from './components/WTabs/WTabs.vue';
import WTagManager from './components/WTagManager/WTagManager.vue';
import WTextarea from './components/WTextarea/WTextarea.vue';
import WTextBlock from './components/WTextBlock/WTextBlock.vue';
import WThemeProvider from './components/WThemeProvider/WThemeProvider.vue';
import WTitleBar from './components/WTitleBar/WTitleBar.vue';
import WToast from './components/WToast/WToast.vue';
import WToolbar from './components/WToolbar/WToolbar.vue';
import WTooltip from './components/WTooltip/WTooltip.vue';
import WUnorderedList from './components/WUnorderedList/WUnorderedList.vue';
import WUSPBar from './components/WUSPBar/WUSPBar.vue';
import WVideoPlayer from './components/WVideoPlayer/WVideoPlayer.vue';
import type { App } from 'vue';

// NOSONAR - Cannot use export...from because components are needed for Vue plugin installer
export {
  WButton,
  WIconButton,
  WInput,
  WTextarea,
  WAccordion,
  WAccordionGroup,
  WAccordionItem,
  WBanner,
  WBreadcrumbs,
  WCard,
  WCheckbox,
  WDivider,
  WDrawer,
  WFieldset,
  WFilterSidebar,
  WFlag,
  WForm,
  WFormFieldGroup,
  WFormActions,
  WGrid,
  WGridLayout,
  WGridItem,
  WTagManager,
  WIcons,
  WImage,
  WLink,
  WMessages,
  WModal,
  WOrderedList,
  WUnorderedList,
  WPageTitle,
  WMenu,
  WCloudinary,
  WPagination,
  WRadio,
  WRadioGroup,
  WScreenReaderOnly,
  WSelect,
  WSlider,
  WSwitch,
  WTabs,
  WTextBlock,
  WTitleBar,
  WToast,
  WTooltip,
  WVideoPlayer,
  WThemeProvider,
  WHomepageHero,
  WMegaNav,
  WImageGallery,
  WCloudinaryGallery,
  WSearch,
  WLogo,
  WIconLink,
  WHeader,
  WFooter,
  WNewsletter,
  WContentStrip,
  WContentPanel,
  WCarousel,
  WUSPBar,
  WPriceBlock,
  WRatingStars,
  WQuantitySelector,
  WProductCard,
  WProductGrid,
  WCategoryBubble,
  WPromoGrid,
  WPromoItem,
  WStickyBanner,
  WToolbar,
  WBackToTop,
  WStatusLink,
};

export default {
  install(app: App) {
    app.component('WButton', WButton);
    app.component('WIconButton', WIconButton);
    app.component('WInput', WInput);
    app.component('WTextarea', WTextarea);
    app.component('WAccordion', WAccordion);
    app.component('WAccordionGroup', WAccordionGroup);
    app.component('WAccordionItem', WAccordionItem);
    app.component('WBanner', WBanner);
    app.component('WBreadcrumbs', WBreadcrumbs);
    app.component('WCard', WCard);
    app.component('WCheckbox', WCheckbox);
    app.component('WDivider', WDivider);
    app.component('WDrawer', WDrawer);
    app.component('WFieldset', WFieldset);
    app.component('WFilterSidebar', WFilterSidebar);
    app.component('WFlag', WFlag);
    app.component('WForm', WForm);
    app.component('WFormFieldGroup', WFormFieldGroup);
    app.component('WFormActions', WFormActions);
    app.component('WGrid', WGrid);
    app.component('WGridLayout', WGridLayout);
    app.component('WGridItem', WGridItem);
    app.component('WTagManager', WTagManager);
    app.component('WIcons', WIcons);
    app.component('WImage', WImage);
    app.component('WLink', WLink);
    app.component('WMessages', WMessages);
    app.component('WModal', WModal);
    app.component('WOrderedList', WOrderedList);
    app.component('WUnorderedList', WUnorderedList);
    app.component('WPageTitle', WPageTitle);
    app.component('WMenu', WMenu);
    app.component('WMegaNav', WMegaNav);
    app.component('WCloudinary', WCloudinary);
    app.component('WPagination', WPagination);
    app.component('WRadio', WRadio);
    app.component('WRadioGroup', WRadioGroup);
    app.component('WScreenReaderOnly', WScreenReaderOnly);
    app.component('WSelect', WSelect);
    app.component('WSlider', WSlider);
    app.component('WSwitch', WSwitch);
    app.component('WTabs', WTabs);
    app.component('WTextBlock', WTextBlock);
    app.component('WTitleBar', WTitleBar);
    app.component('WToast', WToast);
    app.component('WTooltip', WTooltip);
    app.component('WVideoPlayer', WVideoPlayer);
    app.component('WThemeProvider', WThemeProvider);
    app.component('WHomepageHero', WHomepageHero);
    app.component('WImageGallery', WImageGallery);
    app.component('WCloudinaryGallery', WCloudinaryGallery);
    app.component('WSearch', WSearch);
    app.component('WLogo', WLogo);
    app.component('WIconLink', WIconLink);
    app.component('WHeader', WHeader);
    app.component('WFooter', WFooter);
    app.component('WNewsletter', WNewsletter);
    app.component('WContentStrip', WContentStrip);
    app.component('WContentPanel', WContentPanel);
    app.component('WCarousel', WCarousel);
    app.component('WUSPBar', WUSPBar);
    app.component('WPriceBlock', WPriceBlock);
    app.component('WRatingStars', WRatingStars);
    app.component('WQuantitySelector', WQuantitySelector);
    app.component('WProductCard', WProductCard);
    app.component('WProductGrid', WProductGrid);
    app.component('WCategoryBubble', WCategoryBubble);
    app.component('WPromoGrid', WPromoGrid);
    app.component('WPromoItem', WPromoItem);
    app.component('WStickyBanner', WStickyBanner);
    app.component('WToolbar', WToolbar);
    app.component('WBackToTop', WBackToTop);
    app.component('WStatusLink', WStatusLink);
  },
};

// Composables
export {
  provideCloudinaryConfig,
  useCloudinaryConfig,
  CLOUDINARY_CONFIG_KEY,
} from './composables/useCloudinaryProvider';
export { useCarousel } from './composables/useCarousel';
export { usePrice } from './composables/usePrice';

// Type exports — also available via '@takuhii/bricks-core/types'
export type { BrandTheme } from './themes';
export type { CloudinaryConfig } from './composables/useCloudinaryProvider';
export type {
  UseCarouselOptions,
  UseCarouselReturn,
} from './composables/useCarousel';
export type { UsePriceOptions, UsePriceReturn } from './composables/usePrice';
export type {
  CloudinaryProps,
  CloudinaryFormat,
  CloudinaryQuality,
  CloudinaryResourceType,
} from './components/WCloudinary/WCloudinary.vue';
export type {
  InputProps,
  InputType,
  InputSize,
  InputState,
} from './components/WInput/WInput.vue';
export type {
  PaginationProps,
  PaginationSize,
} from './components/WPagination/WPagination.vue';
export type { RadioProps, RadioSize } from './components/WRadio/WRadio.vue';
export type {
  RadioGroupProps,
  RadioGroupOrientation,
  RadioGroupSize,
} from './components/WRadioGroup/WRadioGroup.vue';
export type { ScreenReaderOnlyProps } from './components/WScreenReaderOnly/WScreenReaderOnly.vue';
export type {
  SelectProps,
  SelectOption,
  SelectSize,
  SelectState,
} from './components/WSelect/WSelect.vue';
export type { SliderProps, SliderSize } from './components/WSlider/WSlider.vue';
export type {
  TabsProps,
  TabsSize,
  TabsDistribution,
  TabItem,
} from './components/WTabs/WTabs.vue';
export type { SwitchProps, SwitchSize } from './components/WSwitch/WSwitch.vue';
export type {
  TagManagerProps,
  TagManagerProvider,
} from './components/WTagManager/WTagManager.vue';
export type {
  TextareaProps,
  TextareaSize,
  TextareaState,
  TextareaResize,
} from './components/WTextarea/WTextarea.vue';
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
export type { ToastProps, ToastIntent } from './components/WToast/WToast.vue';
export type {
  TooltipProps,
  TooltipPlacement,
  TooltipTrigger,
} from './components/WTooltip/WTooltip.vue';
export type {
  VideoPlayerProps,
  VideoPreload,
} from './components/WVideoPlayer/WVideoPlayer.vue';
export type {
  HomepageHeroProps,
  HeroColumns,
} from './components/WHomepageHero/WHomepageHero.vue';
export type {
  MegaNavProps,
  MegaNavItem,
  MegaNavGroup,
  MegaNavLink,
  MegaNavFeatured,
} from './components/WMegaNav/WMegaNav.vue';
export type {
  ImageGalleryProps,
  GalleryImage,
} from './components/WImageGallery/WImageGallery.vue';
export type {
  CloudinaryGalleryProps,
  CloudinaryGalleryImage,
} from './components/WCloudinaryGallery/WCloudinaryGallery.vue';
export type { SearchProps } from './components/WSearch/WSearch.vue';
export type {
  LogoProps,
  LogoSize,
  LogoVariant,
} from './components/WLogo/WLogo.vue';
export type {
  IconLinkProps,
  IconLinkPosition,
  IconLinkSize,
} from './components/WIconLink/WIconLink.vue';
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
export type { NewsletterProps } from './components/WNewsletter/WNewsletter.vue';
export type {
  ContentStripProps,
  ContentStripColumns,
} from './components/WContentStrip/WContentStrip.vue';
export type {
  ContentPanelProps,
  ContentPanelVariant,
} from './components/WContentPanel/WContentPanel.vue';
export type {
  CarouselProps,
  CarouselPerView,
} from './components/WCarousel/WCarousel.vue';
export type {
  USPBarProps,
  USPBarItem,
  USPBarVariant,
} from './components/WUSPBar/WUSPBar.vue';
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
  QuantitySelectorProps,
  QuantitySelectorSize,
} from './components/WQuantitySelector/WQuantitySelector.vue';
export type {
  ProductCardProps,
  ProductCardVariant,
} from './components/WProductCard/WProductCard.vue';
export type {
  ProductGridProps,
  ProductGridVariant,
} from './components/WProductGrid/WProductGrid.vue';
export type {
  CategoryBubbleProps,
  CategoryBubbleSize,
} from './components/WCategoryBubble/WCategoryBubble.vue';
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
  ToolbarProps,
  ToolbarItem,
  ToolbarVariant,
} from './components/WToolbar/WToolbar.vue';
export type {
  BackToTopProps,
  BackToTopSize,
  BackToTopVariant,
} from './components/WBackToTop/WBackToTop.vue';
export type {
  StatusLinkProps,
  StatusLinkState,
} from './components/WStatusLink/WStatusLink.vue';
export type {
  FilterSidebarProps,
  FilterSidebarVariant,
  FilterGroup,
  FilterOption,
} from './components/WFilterSidebar/WFilterSidebar.vue';
