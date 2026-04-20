# 🎨 Design Tokens & Visual Guide

## Color Palette

### Primary Colors
```
Magenta/Pink:     #ff006e (RGB: 255, 0, 110)
Purple:           #8338ec (RGB: 131, 56, 236)
Cyan/Blue:        #3a86ff (RGB: 58, 134, 255)
```

### Gradients
```
Primary Rainbow:
linear-gradient(135deg, #ff006e 0%, #8338ec 50%, #3a86ff 100%)

Backgrounds:
linear-gradient(135deg, #0a0a14 0%, #14142a 100%)
```

### Semantic Colors
```
Dark Background:     rgba(10, 10, 20, 0.95)
Glass Cards:         rgba(30, 30, 45, 0.4)
Borders:             rgba(255, 255, 255, 0.1)
Hover Overlay:       rgba(100, 200, 255, 0.1)

Glows:
  Cyan Glow:         rgba(100, 200, 255, 0.6)
  Pink Glow:         rgba(255, 0, 110, 0.6)
  Blue Glow:         rgba(58, 134, 255, 0.6)
```

---

## Typography Scale

```
Sizes:
  36px - Page titles (home)
  28px - Section titles
  24px - Secondary headings
  20px - Component headings
  15px - Body large
  14px - Body standard
  13px - Body small
  12px - Captions
  11px - Mini text

Weights:
  700-800 - Headings
  600 - Emphasis text
  500 - Labels
  400 - Body text
```

---

## Spacing System

```
Base Unit: 4px

Common Values:
  4px   - xs (micro spacing)
  8px   - sm (tight spacing)
  12px  - md (standard spacing)
  16px  - lg (loose spacing)
  20px  - xl (extra loose)
  24px  - 2xl (large spacing)
  32px  - 3xl (very large)
```

---

## Shadow System

```
Soft Shadow:
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

Medium Shadow:
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);

Glow Effect:
  box-shadow: 0 0 20px rgba(100, 200, 255, 0.4);

Inset Glow:
  box-shadow: inset 0 0 20px rgba(100, 200, 255, 0.1);

Multi-layer:
  box-shadow: 0 20px 40px rgba(100, 200, 255, 0.15),
              0 0 40px rgba(100, 200, 255, 0.1);
```

---

## Border Radius

```
Sharp:      4px
Rounded:    8px
Soft:       10px-12px
Very Soft:  16px
Pill:       999px (for circles)
```

---

## Blur Effects

```
Light Blur:     blur(10px)
Medium Blur:    blur(20px)
Heavy Blur:     blur(30px)

With -webkit prefix:
  -webkit-backdrop-filter: blur(20px);
  backdrop-filter: blur(20px);
```

---

## Animation Timings

```
Quick:      0.2s
Standard:   0.3s
Normal:     0.4s
Slow:       0.5s-0.6s

Easing Functions:
  ease           - Default browser easing
  ease-in-out    - Smooth motion
  linear         - Constant speed
  cubic-bezier(0.4, 0, 0.2, 1) - Premium easing
```

---

## Component Specifications

### Sidebar
```
Width:           280px (desktop), 240px (tablet), 70px (mobile)
Background:      rgba(20, 20, 30, 0.7) with blur(20px)
Padding:         24px (desktop), 16px (tablet)
Border:          1px solid rgba(255, 255, 255, 0.1)
```

### Album Card
```
Width:           180px (desktop), 160px (tablet), 140px (mobile)
Aspect Ratio:    1:1 (square)
Border Radius:   16px
Background:      rgba(30, 30, 45, 0.4) with blur(10px)
Border:          1px solid rgba(100, 200, 255, 0.1)
```

### Music Player
```
Height:          56px base + 12px padding
Width:           100% fixed bottom
Background:      rgba(20, 20, 35, 0.8) with blur(20px)
Z-index:         50
Border Top:      1px solid rgba(100, 200, 255, 0.2)
```

### Progress Bar
```
Height:          4px normal, 6px on hover
Background:      rgba(100, 100, 150, 0.3)
Fill:            Primary gradient
Dot Size:        12px (on hover)
```

### Play Button (Main)
```
Size:            48px
Border Radius:   50%
Background:      Primary gradient
Border:          none
Shadow:          0 8px 20px rgba(255, 0, 110, 0.3)
Hover:           0 12px 30px rgba(255, 0, 110, 0.5)
```

---

## Responsive Grid

### Album Grid
```
Desktop:    auto-fill, minmax(180px, 1fr) - ~8 albums per row
Laptop:     auto-fill, minmax(160px, 1fr) - ~7 albums per row
Tablet:     auto-fill, minmax(150px, 1fr) - ~5 albums per row
Mobile:     auto-fill, minmax(140px, 1fr) - ~2-3 albums per row

Gap:        24px (desktop) → 16px (tablet) → 12px (mobile)
```

---

## Hover States

### Album Card
```
Lift:          translateY(-8px)
Border Color:  rgba(100, 200, 255, 0.3)
Background:    rgba(30, 30, 45, 0.6)
Shadow:        0 20px 40px rgba(100, 200, 255, 0.15)
Duration:      0.4s cubic-bezier(0.4, 0, 0.2, 1)
```

### Navigation Item
```
Background:    rgba(100, 200, 255, 0.1)
Border Color:  rgba(100, 200, 255, 0.2)
Color:         rgba(255, 255, 255, 0.8)
Duration:      0.3s ease
```

### Button
```
Scale:         1.1 (110%)
Shadow:        Enhanced glow
Duration:      0.3s ease
```

---

## Active States

### Navigation Item (Active)
```
Background:    rgba(100, 200, 255, 0.15)
Border Color:  rgba(100, 200, 255, 0.3)
Color:         #64c8ff
Box Shadow:    inset 0 0 20px rgba(100, 200, 255, 0.1)
```

### Album Card (Now Playing)
```
Border Color:  rgba(255, 0, 110, 0.5)
Box Shadow:    0 0 30px rgba(255, 0, 110, 0.3),
               inset 0 0 30px rgba(255, 0, 110, 0.1)
```

---

## Keyframe Animations

### Pulse
```css
@keyframes pulse {
  0%, 100% {
    box-shadow: 0 8px 20px rgba(255, 0, 110, 0.3);
  }
  50% {
    box-shadow: 0 8px 30px rgba(255, 0, 110, 0.6);
  }
}
Duration: 2s ease-in-out infinite
```

### Scale Rotate
```css
@keyframes scaleRotate {
  0% {
    transform: rotate(0deg) scale(1);
  }
  100% {
    transform: rotate(360deg) scale(1);
  }
}
Duration: 3s linear infinite
Applied to: Album cover when playing
```

### Equalizer
```css
@keyframes equalizer {
  0%, 100% {
    height: 4px;
  }
  50% {
    height: 12px;
  }
}
Duration: 0.6s ease-in-out infinite
Applied to: 3 bars with staggered delays (0s, 0.2s, 0.4s)
```

### Pulse Ring
```css
@keyframes pulse-ring {
  0% {
    box-shadow: 0 0 0 0 rgba(100, 200, 255, 0.7);
  }
  70% {
    box-shadow: 0 0 0 8px rgba(100, 200, 255, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(100, 200, 255, 0);
  }
}
Duration: 2s ease-in-out infinite
Applied to: Album cover when playing
```

---

## Accessibility

### Color Contrast
```
Text on Dark:    #fff on rgba(10, 10, 20) - 19.56:1 ratio ✓
Text on Glass:   #fff on rgba(30, 30, 45, 0.4) - 15:1 ratio ✓
Labels:          rgba(255, 255, 255, 0.6) - 7.5:1 ratio ✓
Captions:        rgba(100, 200, 255, 0.5) - 5.5:1 ratio ✓
```

### Focus States
```
Outline:         1px solid rgba(100, 200, 255, 0.5)
Outline Offset:  2px
Background:      rgba(100, 200, 255, 0.1)
```

### Motion
```
prefers-reduced-motion: no-preference
All animations respect user preferences
```

---

## Browser Prefixes

```css
/* Backdrop Filter */
-webkit-backdrop-filter: blur(20px);
backdrop-filter: blur(20px);

/* User Select */
-webkit-user-select: none;
user-select: none;

/* Font Smoothing */
-webkit-font-smoothing: antialiased;
-moz-osx-font-smoothing: grayscale;

/* Text Fill (for gradients) */
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
```

---

## Design System Consistency

### Principles
1. **Glassmorphism First**: All surfaces should feel glassy
2. **Glow Over Shadow**: Use glowing shadows instead of dark ones
3. **Smooth Motion**: All transitions use cubic-bezier easing
4. **Consistent Spacing**: Use the 4px base unit
5. **Gradient Accents**: Use gradients for important elements

### Do's
✓ Use backdrop blur on glass elements
✓ Use gradient text for headings
✓ Animate on hover and active states
✓ Use cyan (#64c8ff) for interactive elements
✓ Use pink (#ff006e) for highlights

### Don'ts
✗ Dark hard shadows (use glows instead)
✗ Flat solid backgrounds (add glass effect)
✗ Harsh color transitions (use easing)
✗ Clipped text (use text-overflow: ellipsis)
✗ Static hover states (add animation)

---

This design system ensures consistency and visual cohesion across the entire music player application.

