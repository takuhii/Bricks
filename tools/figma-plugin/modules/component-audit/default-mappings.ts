import type { ComponentMapping } from './types';

/**
 * Default mappings between Figma component names and Vue component names.
 * Figma names use PascalCase (as they appear in the Figma component library).
 * Vue names use the "W" prefix convention from the Bricks design system.
 */
export const DEFAULT_COMPONENT_MAPPINGS: ComponentMapping[] = [
  // Layout
  { figmaName: 'Grid', vueName: 'WGrid' },
  { figmaName: 'GridItem', vueName: 'WGridItem' },
  { figmaName: 'GridLayout', vueName: 'WGridLayout' },
  { figmaName: 'Divider', vueName: 'WDivider' },
  { figmaName: 'ContentPanel', vueName: 'WContentPanel' },
  { figmaName: 'ContentStrip', vueName: 'WContentStrip' },

  // Navigation
  { figmaName: 'Header', vueName: 'WHeader' },
  { figmaName: 'Footer', vueName: 'WFooter' },
  { figmaName: 'MegaNav', vueName: 'WMegaNav' },
  { figmaName: 'Menu', vueName: 'WMenu' },
  { figmaName: 'Breadcrumbs', vueName: 'WBreadcrumbs' },
  { figmaName: 'Tabs', vueName: 'WTabs' },
  { figmaName: 'Pagination', vueName: 'WPagination' },
  { figmaName: 'BackToTop', vueName: 'WBackToTop' },
  { figmaName: 'Toolbar', vueName: 'WToolbar' },

  // Actions
  { figmaName: 'Button', vueName: 'WButton' },
  { figmaName: 'IconButton', vueName: 'WIconButton' },
  { figmaName: 'Link', vueName: 'WLink' },
  { figmaName: 'IconLink', vueName: 'WIconLink' },
  { figmaName: 'StatusLink', vueName: 'WStatusLink' },

  // Forms
  { figmaName: 'Input', vueName: 'WInput' },
  { figmaName: 'Textarea', vueName: 'WTextarea' },
  { figmaName: 'Select', vueName: 'WSelect' },
  { figmaName: 'Checkbox', vueName: 'WCheckbox' },
  { figmaName: 'Radio', vueName: 'WRadio' },
  { figmaName: 'RadioGroup', vueName: 'WRadioGroup' },
  { figmaName: 'Switch', vueName: 'WSwitch' },
  { figmaName: 'Slider', vueName: 'WSlider' },
  { figmaName: 'QuantitySelector', vueName: 'WQuantitySelector' },
  { figmaName: 'Search', vueName: 'WSearch' },
  { figmaName: 'Form', vueName: 'WForm' },
  { figmaName: 'FormActions', vueName: 'WFormActions' },
  { figmaName: 'FormFieldGroup', vueName: 'WFormFieldGroup' },
  { figmaName: 'Fieldset', vueName: 'WFieldset' },

  // Data Display
  { figmaName: 'Accordion', vueName: 'WAccordion' },
  { figmaName: 'AccordionGroup', vueName: 'WAccordionGroup' },
  { figmaName: 'AccordionItem', vueName: 'WAccordionItem' },
  { figmaName: 'Card', vueName: 'WCard' },
  { figmaName: 'ProductCard', vueName: 'WProductCard' },
  { figmaName: 'PriceBlock', vueName: 'WPriceBlock' },
  { figmaName: 'RatingStars', vueName: 'WRatingStars' },
  { figmaName: 'Flag', vueName: 'WFlag' },
  { figmaName: 'TextBlock', vueName: 'WTextBlock' },
  { figmaName: 'PageTitle', vueName: 'WPageTitle' },
  { figmaName: 'TitleBar', vueName: 'WTitleBar' },
  { figmaName: 'OrderedList', vueName: 'WOrderedList' },
  { figmaName: 'UnorderedList', vueName: 'WUnorderedList' },
  { figmaName: 'Icons', vueName: 'WIcons' },

  // Media
  { figmaName: 'Image', vueName: 'WImage' },
  { figmaName: 'ImageGallery', vueName: 'WImageGallery' },
  { figmaName: 'Cloudinary', vueName: 'WCloudinary' },
  { figmaName: 'CloudinaryGallery', vueName: 'WCloudinaryGallery' },
  { figmaName: 'VideoPlayer', vueName: 'WVideoPlayer' },
  { figmaName: 'Carousel', vueName: 'WCarousel' },

  // Feedback
  { figmaName: 'Modal', vueName: 'WModal' },
  { figmaName: 'Drawer', vueName: 'WDrawer' },
  { figmaName: 'Toast', vueName: 'WToast' },
  { figmaName: 'Tooltip', vueName: 'WTooltip' },
  { figmaName: 'Messages', vueName: 'WMessages' },
  { figmaName: 'Banner', vueName: 'WBanner' },
  { figmaName: 'StickyBanner', vueName: 'WStickyBanner' },

  // Marketing / Promo
  { figmaName: 'HomepageHero', vueName: 'WHomepageHero' },
  { figmaName: 'PromoGrid', vueName: 'WPromoGrid' },
  { figmaName: 'PromoItem', vueName: 'WPromoItem' },
  { figmaName: 'CategoryBubble', vueName: 'WCategoryBubble' },
  { figmaName: 'Newsletter', vueName: 'WNewsletter' },
  { figmaName: 'USPBar', vueName: 'WUSPBar' },

  // Branding / Utility
  { figmaName: 'Logo', vueName: 'WLogo' },
  { figmaName: 'ThemeProvider', vueName: 'WThemeProvider' },
  { figmaName: 'ScreenReaderOnly', vueName: 'WScreenReaderOnly' },
  { figmaName: 'TagManager', vueName: 'WTagManager' },
];
