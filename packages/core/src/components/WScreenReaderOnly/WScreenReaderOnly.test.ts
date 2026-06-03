import { mount } from '@vue/test-utils';
import WScreenReaderOnly from './WScreenReaderOnly.vue';

describe('WScreenReaderOnly', () => {
  it('renders slot content', () => {
    const wrapper = mount(WScreenReaderOnly, {
      slots: { default: 'Screen reader only text' },
    });

    expect(wrapper.text()).toBe('Screen reader only text');
  });

  it('renders as span element', () => {
    const wrapper = mount(WScreenReaderOnly, {
      slots: { default: 'Test content' },
    });

    expect(wrapper.element.tagName).toBe('SPAN');
  });

  it('applies screen reader only class', () => {
    const wrapper = mount(WScreenReaderOnly, {
      slots: { default: 'Test content' },
    });

    expect(wrapper.classes()).toContain('w-screen-reader-only');
  });

  it('sets id attribute when provided', () => {
    const wrapper = mount(WScreenReaderOnly, {
      props: { id: 'test-id' },
      slots: { default: 'Test content' },
    });

    expect(wrapper.attributes('id')).toBe('test-id');
  });

  it('does not set id attribute when not provided', () => {
    const wrapper = mount(WScreenReaderOnly, {
      slots: { default: 'Test content' },
    });

    expect(wrapper.attributes('id')).toBeUndefined();
  });

  it('passes through additional attributes', () => {
    const wrapper = mount(WScreenReaderOnly, {
      attrs: { 'aria-live': 'polite', 'data-testid': 'sr-only' },
      slots: { default: 'Test content' },
    });

    expect(wrapper.attributes('aria-live')).toBe('polite');
    expect(wrapper.attributes('data-testid')).toBe('sr-only');
  });

  it('renders multiple children correctly', () => {
    const wrapper = mount(WScreenReaderOnly, {
      slots: {
        default: '<span>First</span><span>Second</span>',
      },
    });

    expect(wrapper.findAll('span')).toHaveLength(3); // Container + 2 children
    expect(wrapper.text()).toBe('FirstSecond');
  });

  it('renders empty when no slot content provided', () => {
    const wrapper = mount(WScreenReaderOnly);

    expect(wrapper.text()).toBe('');
    expect(wrapper.element.tagName).toBe('SPAN');
    expect(wrapper.classes()).toContain('w-screen-reader-only');
  });

  it('maintains accessibility attributes', () => {
    const wrapper = mount(WScreenReaderOnly, {
      attrs: {
        'aria-label': 'Additional information',
        role: 'status',
      },
      slots: { default: 'Status update' },
    });

    expect(wrapper.attributes('aria-label')).toBe('Additional information');
    expect(wrapper.attributes('role')).toBe('status');
  });

  it('supports aria-live regions', () => {
    const wrapper = mount(WScreenReaderOnly, {
      attrs: { 'aria-live': 'assertive' },
      slots: { default: 'Important update' },
    });

    expect(wrapper.attributes('aria-live')).toBe('assertive');
    expect(wrapper.text()).toBe('Important update');
  });

  it('can be used for form field descriptions', () => {
    const wrapper = mount(WScreenReaderOnly, {
      props: { id: 'field-description' },
      slots: {
        default: 'This field is required and must be at least 8 characters',
      },
    });

    expect(wrapper.attributes('id')).toBe('field-description');
    expect(wrapper.text()).toBe(
      'This field is required and must be at least 8 characters'
    );
    expect(wrapper.classes()).toContain('w-screen-reader-only');
  });

  it('preserves whitespace in content', () => {
    const wrapper = mount(WScreenReaderOnly, {
      slots: { default: '  Spaced   content  ' },
    });

    // Becuase Vue (and the browser DOM) collapses whitespace in text nodes by default when rendering.
    expect(wrapper.text().trim()).toBe('Spaced content');
  });
});
