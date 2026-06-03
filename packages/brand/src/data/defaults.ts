/**
 * Default configuration data.
 *
 * Import these in consuming apps as sensible starting points:
 *   import { defaultFooterColumns, defaultSocialLinks } from '@takuhii/bricks-brand/data'
 *
 * Override or extend as needed per-project.
 */

import type {
  FooterColumn,
  FooterSocialLink,
  FooterPaymentIcon,
  ToolbarItem,
  USPBarItem,
  HeaderAction,
} from '@takuhii/bricks-core';

// Footer

export const defaultFooterColumns: FooterColumn[] = [
  {
    title: 'Customer Support',
    links: [
      { label: 'Help Centre', href: '/help' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Track My Order', href: '/track-order' },
      { label: 'Returns & Refunds', href: '/returns' },
      { label: 'Delivery Information', href: '/delivery' },
    ],
  },
  {
    title: 'About Us',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Corporate Responsibility', href: '/corporate-responsibility' },
      { label: 'Press Office', href: '/press' },
      { label: 'Investor Relations', href: '/investors' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Kitchen Design', href: '/services/kitchens' },
      { label: 'Bathroom Design', href: '/services/bathrooms' },
      { label: 'Installation Services', href: '/services/installation' },
      { label: 'Trade Account', href: '/trade' },
      { label: 'Finance', href: '/finance' },
    ],
  },
  {
    title: 'Useful Links',
    links: [
      { label: 'Store Finder', href: '/stores' },
      { label: 'Ideas & Advice', href: '/ideas' },
      { label: 'Gift Cards', href: '/gift-cards' },
      { label: 'Accessibility', href: '/accessibility' },
      { label: 'Privacy Policy', href: '/privacy' },
    ],
  },
];

export const defaultSocialLinks: FooterSocialLink[] = [
  {
    icon: 'mdi:facebook',
    href: 'https://www.facebook.com/',
    label: 'Facebook',
  },
  {
    icon: 'mdi:twitter',
    href: 'https://twitter.com/',
    label: 'X (Twitter)',
  },
  {
    icon: 'mdi:instagram',
    href: 'https://www.instagram.com/',
    label: 'Instagram',
  },
  {
    icon: 'mdi:youtube',
    href: 'https://www.youtube.com/',
    label: 'YouTube',
  },
  {
    icon: 'mdi:pinterest',
    href: 'https://www.pinterest.com/',
    label: 'Pinterest',
  },
];

export const defaultPaymentIcons: FooterPaymentIcon[] = [
  { src: '/payments/visa.svg', alt: 'Visa' },
  { src: '/payments/mastercard.svg', alt: 'Mastercard' },
  { src: '/payments/amex.svg', alt: 'American Express' },
  { src: '/payments/paypal.svg', alt: 'PayPal' },
  { src: '/payments/klarna.svg', alt: 'Klarna' },
  { src: '/payments/apple-pay.svg', alt: 'Apple Pay' },
  { src: '/payments/google-pay.svg', alt: 'Google Pay' },
];

export const defaultCopyright = `© ${new Date().getFullYear()} Your Company. All rights reserved.`;

// Header

export const defaultToolbarItems: ToolbarItem[] = [
  { icon: 'mdi:lightbulb-outline', label: 'Ideas & Advice', href: '/ideas' },
  { icon: 'mdi:truck-outline', label: 'Track my order', href: '/track-order' },
  {
    icon: 'mdi:clipboard-list-outline',
    label: 'Project list',
    href: '/project-list',
  },
];

export const defaultHeaderActions: HeaderAction[] = [
  { icon: 'mdi:account-outline', label: 'Sign In', href: '/login' },
  { icon: 'mdi:map-marker-outline', label: 'Store Finder', href: '/stores' },
  { icon: 'mdi:cart-outline', label: 'Basket', href: '/basket' },
];

export const defaultUSPItems: USPBarItem[] = [
  {
    icon: 'mdi:cursor-default-click-outline',
    title: 'FREE Click & Collect',
    subtitle: 'from 230+ stores',
  },
  { icon: 'mdi:truck-outline', title: 'Home Delivery', subtitle: 'from £4*' },
  {
    icon: 'mdi:fast-forward',
    title: 'Rapid Delivery',
    subtitle: 'within 3 hours*',
  },
];
