# FeatureShowcase Component

A premium, accessible feature showcase component for marketing pages that displays product features in an interactive tab-based interface.

## Features

- ✅ **All features visible at a glance** - Tab navigation shows all features
- ✅ **Deep exploration** - Click tabs to see detailed information with media
- ✅ **Fully accessible** - Keyboard navigation, ARIA labels, focus states
- ✅ **Mobile-friendly** - Horizontal scrollable tabs, responsive layout
- ✅ **Performance optimized** - Lazy-loading media, GPU-accelerated animations
- ✅ **No scroll hacks** - Robust implementation without fragile scroll-lock
- ✅ **Premium animations** - Smooth, tasteful transitions using Framer Motion
- ✅ **Data-driven** - Easy to customize with feature data

## Usage

### Basic Usage

```tsx
import FeatureShowcase from '@/components/marketing/FeatureShowcase';

export default function Page() {
  return (
    <div>
      <FeatureShowcase />
    </div>
  );
}
```

### Custom Configuration

```tsx
import FeatureShowcase from '@/components/marketing/FeatureShowcase';
import { Feature } from '@/data/features';

const customFeatures: Feature[] = [
  {
    id: 'custom-1',
    title: 'Custom Feature',
    description: 'Description here',
    bullets: ['Bullet 1', 'Bullet 2'],
    tag: 'Category',
    media: {
      type: 'image',
      src: '/images/custom.png',
      alt: 'Custom feature image',
    },
    cta: {
      text: 'Learn More',
      href: '/custom',
    },
  },
];

export default function Page() {
  return (
    <div>
      <FeatureShowcase
        features={customFeatures}
        eyebrow="Custom Eyebrow"
        headline="Custom Headline"
        subheadline="Custom subheadline text"
      />
    </div>
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `features` | `Feature[]` | `FEATURES` from data file | Array of feature objects to display |
| `eyebrow` | `string` | From config | Small text above headline |
| `headline` | `string` | From config | Main heading |
| `subheadline` | `string` | From config | Supporting text below headline |

## Feature Data Structure

```typescript
interface Feature {
  id: string;                    // Unique identifier
  title: string;                 // Feature name (shown in tab)
  description: string;           // Main description
  bullets: string[];             // Feature highlights
  tag: string;                   // Category tag (e.g., "Operations")
  media: {
    type: 'image' | 'video' | 'lottie';
    src: string;                 // Media URL
    alt: string;                 // Alt text for images
  };
  cta?: {                        // Optional call-to-action
    text: string;
    href: string;
  };
}
```

## Keyboard Navigation

- **Tab** - Navigate through tabs
- **Arrow Left/Right** - Navigate between features
- **Home** - Jump to first feature
- **End** - Jump to last feature
- **Enter** - Select focused tab

## Accessibility

- Full ARIA support (tablist, tab, tabpanel roles)
- Keyboard navigation
- Visible focus states
- Screen reader friendly
- Respects `prefers-reduced-motion`

## Performance

- Media lazy-loading (only active feature's media loads)
- GPU-accelerated animations (transform, opacity)
- Memoized callbacks
- Minimal re-renders

## File Structure

```
src/
  components/
    marketing/
      FeatureShowcase.tsx    # Main component
      README.md              # This file
  data/
    features.ts              # Feature data and types
```

## Example Page

See `/app/features-example/page.tsx` for a complete example with navigation and footer.
