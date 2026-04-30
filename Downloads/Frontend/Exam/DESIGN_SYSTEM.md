# 🎨 Design System Documentation

## Visual Language

### Color Palette

#### Primary Colors
- **Primary Blue** (#0ea5e9)
  - Used for: Main CTAs, navigation, highlights
  - Symbolizes: Trust, healthcare, calm
  
- **Secondary Purple** (#a855f7)
  - Used for: Secondary actions, warnings
  - Symbolizes: Care, attention

#### Semantic Colors
| Color | Usage | Hex Code |
|-------|-------|----------|
| Success Green | Confirmations, completions | #22c55e |
| Warning Amber | Alerts, reminders | #f59e0b |
| Danger Red | Errors, emergencies | #ef4444 |
| Gray (neutral) | Text, borders, backgrounds | #6b7280 |

#### Accessibility
- All color combinations meet WCAG AA contrast ratio (4.5:1 minimum)
- Never rely on color alone for information
- Support for color-blind users with icons

---

## Typography

### Font Stack
```css
/* Using system fonts for better performance */
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
```

### Text Sizes (Mobile-First)

| Class | Size | Usage |
|-------|------|-------|
| `text-xs` | 12px | Captions, hints, step counter |
| `text-sm` | 14px | Body text, descriptions |
| `text-base` | 16px | Default body text |
| `text-lg` | 18px | Card titles |
| `text-xl` | 20px | Section headers |
| `text-2xl` | 24px | Screen titles |
| `text-3xl` | 30px | Large headlines |
| `text-4xl` | 36px | Extra large (success screens) |
| `text-5xl` | 48px | Timer display |

### Font Weights

| Weight | Class | Usage |
|--------|-------|-------|
| 400 | `font-normal` | Body text |
| 500 | `font-medium` | Labels, helper text |
| 600 | `font-semibold` | Card titles |
| 700 | `font-bold` | Screen headers |

---

## Component Guidelines

### Buttons

#### Button States
```
Default (Enabled):
- Background: Primary Blue
- Text: White
- Padding: 12px (top/bottom) × 16px (left/right)
- Height: 48px (minimum touch target)

Hover:
- Background: Darker Blue (700)
- Scale: Subtle scale effect

Active/Pressed:
- Scale: 95% (scale-95)
- Immediate visual feedback

Disabled:
- Background: Gray (300)
- Text: Gray (600)
- Cursor: not-allowed
- Opacity: Visual indication of disabled state
```

#### Button Variants
```javascript
primary    // Main actions (blue)
secondary  // Alternative actions (gray)
success    // Positive confirmations (green)
danger     // Destructive actions (red)
disabled   // Non-clickable state
```

### Cards

#### Card Anatomy
```
┌─────────────────────────┐
│ Padding: 16px (p-4)     │ ← Content area
│ Content here            │
└─────────────────────────┘
 ↑                       ↑
Border: 1px or 2px    Border-radius: 8px
```

#### Card Variants
- **Default**: Border-based, subtle shadow
- **Elevated**: Strong shadow for depth
- **Outlined**: Bold 2px border for emphasis

### Input Fields

#### Text Input
```css
border: 2px solid #e5e7eb;
border-radius: 8px;
padding: 12px 16px;
font-size: 16px; /* Prevents zoom on iOS */

:focus {
  border-color: #0ea5e9;
  outline: none;
}
```

#### Checkbox/Radio
```css
width: 20px;
height: 20px;
cursor: pointer;
accent-color: #0ea5e9;
```

---

## Spacing System

### Base Unit: 4px
All spacing uses multiples of 4px for consistency

| Class | Size | Usage |
|-------|------|-------|
| `p-2` | 8px | Small internal spacing |
| `p-3` | 12px | Standard internal padding |
| `p-4` | 16px | Card/container padding |
| `p-6` | 24px | Screen padding |
| `gap-2` | 8px | Small gap between items |
| `gap-3` | 12px | Standard gap |
| `gap-4` | 16px | Large gap |

### Margin
- Top/bottom margins: Use gap for items, padding for containers
- Left/right margins: Padding approach preferred

---

## Responsive Design

### Mobile-First Breakpoints
```css
/* Mobile (default): < 640px */
max-w-sm (384px - 448px)

/* Tablet: >= 640px */
Not used in this project

/* Desktop: >= 1024px */
Not used in this project
```

### Container
```css
.mobile-container {
  max-width: 448px;
  margin-left: auto;
  margin-right: auto;
  min-height: 100vh;
  flex-direction: column;
}
```

---

## Animations & Transitions

### Duration
- **Fast**: 150ms - Quick feedback (hover states)
- **Standard**: 200ms - Typical transitions
- **Slow**: 500ms - Progress animations

### Easing
- `ease-in-out`: Default for most transitions

### Common Animations
```css
/* Smooth color transitions */
transition: background-color 200ms ease-in-out;

/* Growth animations */
transition: transform 500ms ease-in-out;

/* Fade in/out */
opacity: 0 → 1, duration: 500ms

/* Bounce */
animation: bounce (built-in Tailwind)

/* Scale on press */
active:scale-95
```

---

## Gradients

### Header Gradients
Primary screens use gradients for visual interest:

```css
/* Symptom Input */
from-blue-500 to-blue-600

/* Doctor Discovery */
(same blue)

/* Confirmation */
from-green-50 to-blue-50

/* Hospital Arrival */
from-purple-500 to-purple-600

/* Waiting Experience */
from-blue-50 via-purple-50 to-pink-50
```

---

## Layout Patterns

### Header Pattern
```
┌──────────────────────────────────┐
│ Gradient Background              │
│ Padding: 24px (p-6) + 32px pt-8  │
│                                  │
│ ✓ Title (2xl, bold, white)       │
│ ✓ Subtitle (sm, lighter white)   │
└──────────────────────────────────┘
```

### Content Pattern
```
┌──────────────────────────────────┐
│ Padding: 24px (p-6)              │
│ Max height: Fill viewport         │
│ Overflow-y: auto (pb-24)          │
│                                  │
│ ✓ Content area                   │
│ ✓ Scroll if needed               │
└──────────────────────────────────┘
```

### Footer Pattern
```
┌──────────────────────────────────┐
│ sticky bottom-0                  │
│ Border-top: 1px gray-200         │
│ Padding: 24px (p-6)              │
│                                  │
│ ✓ Primary button (full width)    │
│ ✓ Step counter (12px, gray)      │
└──────────────────────────────────┘
```

---

## Icons

### Source: Lucide React
- 24px default size (w-6, h-6)
- Color mapping to semantic meaning:
  - Blue (600): Primary/informational
  - Green: Success/positive
  - Purple: Attention/secondary
  - Red: Danger/warning
  - Gray: Neutral/disabled

### Common Icons
| Icon | Meaning | Color |
|------|---------|-------|
| CheckCircle | Success, completion | Green |
| AlertCircle | Warning, attention needed | Yellow/Red |
| Clock | Time, appointment | Blue |
| MapPin | Location | Blue |
| Users | Queue, people | Purple |
| Pill | Medication | Blue |
| Bell | Notification, reminder | Indigo |
| Calendar | Date, appointment | Green |

---

## Dark Mode Support

Currently: Light mode only

To add dark mode:
```javascript
// tailwind.config.js
darkMode: 'class',

// In components
className="dark:bg-gray-900 dark:text-white"
```

---

## Accessibility Guidelines

### Color Contrast
- Text on background: 4.5:1 ratio (WCAG AA)
- Large text (18px+): 3:1 ratio
- UI components: 3:1 ratio

### Touch Targets
- Minimum: 44×44px (recommended)
- Buttons in this project: 48×48px (12px padding, 24px font)
- Spacing between: 8px minimum

### Focus Indicators
- Added via standard `:focus` state
- Border color changes to primary blue
- Visible on keyboard navigation

### Text Readability
- Line length: Constrained by max-w-sm
- Line height: Default (1.5) for body text
- Font size: Minimum 16px on mobile (prevents zoom)

---

## Performance Considerations

### CSS Performance
- Tailwind purges unused styles
- Production CSS: ~15KB gzipped
- No unused media queries

### Animation Performance
- Uses CSS transforms (GPU accelerated)
- Avoids expensive properties (width, height)
- Uses `transform: scale()` instead of size changes

### Image Optimization
- Emoji used instead of image files
- No external images (improves load time)
- SVG icons from lucide-react (scalable)

---

## Component Behavior on Different Devices

### Small Phone (320px)
- Slight text overflow possible
- Buttons still 48px (full width)
- Spacing maintained

### Standard Phone (375px - 414px)
- Optimal design target
- All content comfortable

### Large Phone (480px+)
- Extra padding available
- max-w-sm constraint kicks in
- Centered on screen

---

## Migration to New Design

If updating colors/styles:

1. **Colors**: Edit `tailwind.config.js`
2. **Spacing**: Update `theme.spacing`
3. **Typography**: Modify default sizes
4. **Components**: Update variant definitions
5. **Test**: Check all screens

---

## Design Tokens

```javascript
// Could be extracted to constants
const colors = {
  primary: '#0ea5e9',
  success: '#22c55e',
  warning: '#f59e0b',
  danger: '#ef4444',
};

const spacing = {
  xs: '8px',
  sm: '12px',
  md: '16px',
  lg: '24px',
};

const typography = {
  h1: { size: '24px', weight: '700' },
  h2: { size: '20px', weight: '600' },
  body: { size: '14px', weight: '400' },
};
```

---

**Design System Last Updated**: April 30, 2026
