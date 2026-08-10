# C9 PRO — Design System

**Extracted from:** index.html prototype
**Implemented in:** Tailwind CSS + shared React components

---

## Colors

| Token | Value | Usage |
|-------|-------|-------|
| bg | #07101d | App background |
| panel | #0c1727 | Cards, sidebar |
| panel-2 | #101d30 | Hover states |
| panel-3 | #13233a | Inputs, sub-panels |
| line | rgba(148,163,184,.14) | Borders, dividers |
| foreground | #f5f7fb | Primary text |
| muted | #8fa0b7 | Secondary text |
| primary | #7c3aed | Brand, CTAs, active nav |
| primary-2 | #5b21b6 | Gradient end |
| cyan | #06b6d4 | Accent, charts |
| success | #22c55e | Published, positive |
| warning | #f59e0b | Draft, pending |
| danger | #ef4444 | Errors, negative |
| info | #3b82f6 | Review, informational |

## Typography

- **Family:** Inter (400, 500, 600, 700, 800, 900)
- **H1:** 24px, tracking -0.03em
- **H3 (card title):** 12px
- **Body:** 11-12px
- **Labels/captions:** 9-10px
- **KPI value:** 22px, weight 800
- **Nav item:** 12px

## Spacing

- Card padding: 17px (p-4)
- Card gap: 14px (gap-3.5)
- Section gap: 14px
- Nav item padding: 9px 11px
- Form field height: 36px

## Radius

- Default: 18px (rounded-xl)
- Cards: 18px
- Buttons: 10px
- Nav items: 11px
- Badges: 999px (pill)
- Icons: 9-10px

## Shadows

- Card: 0 18px 50px rgba(0,0,0,.24)
- Primary glow: 0 8px 25px rgba(124,58,237,.22)
- AI orb: 0 0 35px rgba(168,85,247,.45)

## Components

### MetricCard
Icon + label top row, large value, delta indicator. Decorative circle in top-right.

### Card
Gradient background, border, title + subtitle header, optional action slot.

### StatusBadge
Pill badge with color-coded background (published=green, draft=amber, review=blue).

### NavItem
Full-width button, icon + label, active state with gradient background and glow.

### Button
- Default: bordered, panel background
- Primary: purple gradient with glow
- Cyan: cyan-to-blue gradient

### Table
Header row with uppercase labels, body rows with border separators.

### Tabs
Underline-based active indicator, no background.

### Chart
Area/line charts with gradient fills, grid lines at low opacity.

### CommandPalette
Overlay with search input, grouped results, keyboard navigation.

### AI Orb
Radial gradient circle with glow shadow, used in AI Studio hero.

## Animations

- Fade in: translateY(8px) + opacity, 0.3s
- Pulse glow: shadow intensity, 2s loop
- Hover transitions: 0.18s
