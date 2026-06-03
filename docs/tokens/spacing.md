# Spacing

A consistent spacing scale used for padding, margin, and gaps.

| Token | Variable | Value |
|-------|----------|-------|
| `space-0` | `$token-space-0` | `0` |
| `space-1` | `$token-space-1` | `4px` |
| `space-2` | `$token-space-2` | `8px` |
| `space-3` | `$token-space-3` | `12px` |
| `space-4` | `$token-space-4` | `16px` |
| `space-5` | `$token-space-5` | `24px` |
| `space-6` | `$token-space-6` | `32px` |
| `space-7` | `$token-space-7` | `48px` |
| `space-8` | `$token-space-8` | `64px` |

## Usage

```scss
.card {
  padding: $token-space-4;        // 16px
  margin-bottom: $token-space-6;  // 32px
  gap: $token-space-3;            // 12px
}
```

## Tailwind Mapping

With `@takuhii/bricks-tailwind`, spacing tokens map to Tailwind utilities:

```html
<div class="p-4 mb-6 gap-3">...</div>
```
