# Brand Theme Guide

This guide explains how to add custom brand themes to the Theme Playground. The system uses CSS variables for theming, which work seamlessly with dark mode.

## Overview

The brand theme system consists of:

- **Brand CSS File** - `brand.css` contains all brand variables
- **CSS Variables** - Imported into `globals.css`
- **Tailwind Theme Mapping** - Exposes CSS variables as Tailwind utilities
- **cva Variants** - Components use `class-variance-authority` for type-safe variants

---

## Step 1: Edit Brand CSS Variables

Edit `packages/ui/src/styles/brand.css`:

```css
:root {
  /* Brand - Light Mode */
  --brand-primary: oklch(0.55 0.2 250);
  --brand-primary-foreground: oklch(1 0 0);
  --brand-secondary: oklch(0.75 0.15 200);
  --brand-secondary-foreground: oklch(1 0 0);
  --brand-accent: oklch(0.85 0.12 150);
  --brand-accent-foreground: oklch(0.2 0 0);
}

/* Dark Mode */
.dark {
  /* Brand - Dark Mode */
  --brand-primary: oklch(0.7 0.22 260);
  --brand-primary-foreground: oklch(0.15 0 0);
  --brand-secondary: oklch(0.65 0.18 210);
  --brand-secondary-foreground: oklch(0.15 0 0);
  --brand-accent: oklch(0.6 0.15 160);
  --brand-accent-foreground: oklch(0.95 0 0);
}
```

### Color Format

We use OKLCH color format for better color harmony and accessibility:

- `oklch(L C H)` - Lightness, Chroma, Hue
- Use [oklch.com](https://oklch.com) to find colors

---

## Step 2: Import in globals.css

The brand.css is already imported in `globals.css`. Make sure it appears before your theme variables:

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
@import "@fontsource-variable/inter";
@import "./brand.css";

@custom-variant dark (&:is(.dark *));
/* ... rest of globals.css */
```

---

## Step 3: Map to Tailwind Theme

Add the brand colors to the `@theme inline` block in `globals.css`:

```css
@theme inline {
  /* ... existing variables */

  /* Brand colors */
  --color-brand-primary: var(--brand-primary);
  --color-brand-primary-foreground: var(--brand-primary-foreground);
  --color-brand-secondary: var(--brand-secondary);
  --color-brand-secondary-foreground: var(--brand-secondary-foreground);
  --color-brand-accent: var(--brand-accent);
  --color-brand-accent-foreground: var(--brand-accent-foreground);
}
```

Now you can use them in classes:

- `bg-brand-primary`
- `text-brand-secondary-foreground`
- `border-brand-accent/30`

---

## Step 4: Add cva Variants to Components

### Button Component

In `packages/ui/src/components/button.tsx`, add brand variants:

```tsx
const buttonVariants = cva("/* base styles */", {
  variants: {
    variant: {
      // ... existing variants

      // Brand variants
      brand: "bg-brand-primary text-brand-primary-foreground hover:opacity-90",
      "brand-outline":
        "border-brand-primary text-brand-primary hover:bg-brand-primary/10",
      "brand-secondary":
        "bg-brand-secondary text-brand-secondary-foreground hover:opacity-90",
      "brand-ghost": "hover:bg-brand-primary/10 hover:text-brand-primary",
    },
    size: {
      /* ... */
    },
  },
  defaultVariants: {
    /* ... */
  },
})
```

### Badge Component

In `packages/ui/src/components/badge.tsx`:

```tsx
const badgeVariants = cva("/* base styles */", {
  variants: {
    variant: {
      // ... existing variants

      // Brand variants
      brand:
        "border-transparent bg-brand-primary text-brand-primary-foreground",
      "brand-outline": "border-brand-primary text-brand-primary",
      "brand-secondary":
        "border-transparent bg-brand-secondary text-brand-secondary-foreground",
      "brand-accent":
        "border-transparent bg-brand-accent text-brand-accent-foreground",
    },
  },
  defaultVariants: {
    /* ... */
  },
})
```

### Card Component

In `packages/ui/src/components/card.tsx`:

```tsx
const cardVariants = cva("/* base styles */", {
  variants: {
    variant: {
      default: "border-border",

      // Brand variants
      brand: "border-brand-primary/30 bg-brand-primary/5",
      "brand-secondary": "border-brand-secondary/30 bg-brand-secondary/5",
      "brand-accent": "border-brand-accent/30 bg-brand-accent/5",
      elevated: "border-transparent shadow-lg",
      ghost: "border-transparent",
    },
    padding: {
      none: "",
      sm: "p-3",
      default: "p-6",
      lg: "p-8",
    },
  },
  defaultVariants: {
    /* ... */
  },
})
```

---

## Usage Examples

### Using in JSX

```tsx
import { Button } from "@workspace/ui/components/button"
import { Badge } from "@workspace/ui/components/badge"
import { Card, CardHeader, CardTitle, CardContent } from "@workspace/ui/components/card"

// Buttons
<Button variant="brand">Primary Action</Button>
<Button variant="brand-outline">Secondary</Button>
<Button variant="brand-ghost">Tertiary</Button>

// Badges
<Badge variant="brand">New Feature</Badge>
<Badge variant="brand-accent">Trending</Badge>

// Cards
<Card variant="brand">
  <CardHeader>
    <CardTitle>Analytics</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Stats here</p>
  </CardContent>
</Card>
```

### Using in CSS (with arbitrary values)

```tsx
// Using arbitrary values for more control
<div className="bg-brand-primary/20 border-brand-primary/40">
  Custom opacity
</div>

// Hover states
<button className="hover:bg-brand-secondary/80">
  Hover effect
</button>
```

---

## Adding New Brand Colors

To add additional brand colors (e.g., `brand-success`, `brand-warning`):

1. **Brand CSS** - Add to `brand.css`:

   ```css
   :root {
     --brand-success: oklch(0.7 0.15 140);
     --brand-success-foreground: oklch(1 0 0);
   }
   .dark {
     --brand-success: oklch(0.6 0.18 145);
     --brand-success-foreground: oklch(0.15 0 0);
   }
   ```

2. **Tailwind Theme** - Add mapping in `globals.css`:

   ```css
   --color-brand-success: var(--brand-success);
   --color-brand-success-foreground: var(--brand-success-foreground);
   ```

3. **Component Variants** - Add cva variants:
   ```tsx
   success: "bg-brand-success text-brand-success-foreground",
   "success-outline": "border-brand-success text-brand-success",
   ```

---

## Dark Mode Behavior

All brand colors automatically support dark mode. The values in `.dark` block in `brand.css` override the light values, so:

- `bg-brand-primary` uses `--brand-primary` in light mode
- `bg-brand-primary` uses dark mode `--brand-primary` in dark mode

This ensures consistent brand identity across themes.

---

## Tips

- Use `/` for opacity (e.g., `bg-brand-primary/10` for 10% opacity)
- Use `text-foreground` or `text-brand-primary-foreground` for accessible text
- Test all brand variants in both light and dark modes
- Keep contrast ratios accessible (WCAG AA: 4.5:1 for text)
