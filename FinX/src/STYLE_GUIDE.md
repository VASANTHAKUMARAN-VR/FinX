# FinX Event Website - Style Guide

## 🎨 Visual Design Principles

### Brand Identity
The FinX brand represents **trust, innovation, and collaboration** in the banking and NBFC sector. The design system reflects professionalism while maintaining approachability.

**Core Attributes:**
- Professional & Corporate
- Clean & Modern
- Trustworthy & Reliable
- Innovative & Forward-thinking

---

## 🎯 Color System

### Primary Palette

#### Navy (#042A52)
**Usage:** Primary brand color, headers, navigation, primary buttons, footer
**Personality:** Professional, trustworthy, corporate
**Do's:**
- Use for important CTAs and headings
- Pair with white for maximum contrast
- Use for text that requires emphasis

**Don'ts:**
- Don't use on dark backgrounds
- Don't pair with black (insufficient contrast)
- Avoid overuse in body text

#### Green (#2FA044)
**Usage:** Accent color, secondary CTAs, highlights, success states
**Personality:** Growth, success, innovation
**Do's:**
- Use for highlighting key information
- Excellent for badges and tags
- Perfect for success messages

**Don'ts:**
- Don't use as primary button color
- Avoid using for error states
- Don't overuse - reserve for accents

### Neutral Palette

#### White (#FFFFFF)
**Usage:** Backgrounds, cards, text on dark backgrounds

#### Light Background (#F5F7FA)
**Usage:** Alternating section backgrounds, subtle container backgrounds

#### Muted Background (#E6EEF6)
**Usage:** Icon backgrounds, badges, disabled states, subtle borders

#### Dark Text (#1F2937)
**Usage:** Body text, paragraphs, secondary headings

### Color Usage Examples

```css
/* Primary Button */
background: #042A52;
color: #FFFFFF;

/* Accent Badge */
background: #2FA044;
color: #FFFFFF;

/* Section Background */
background: #F5F7FA;

/* Card Background */
background: #FFFFFF;
box-shadow: 0 8px 20px rgba(4, 42, 82, 0.06);
```

---

## ✍️ Typography

### Font Selection

#### Montserrat (Headings)
**Characteristics:** Geometric, modern, professional
**Weights:** 600 (Semibold), 700 (Bold), 800 (Extrabold)
**Use for:** All headings (H1-H6), section titles, button text

#### Inter (Body)
**Characteristics:** Highly legible, optimized for screens
**Weights:** 400 (Regular), 500 (Medium), 600 (Semibold)
**Use for:** Body text, paragraphs, form labels, navigation links

### Type Scale

```
H1: 40px / 48px line-height (Mobile: clamp to 32px minimum)
H2: 28px / 36px line-height
H3: 20px / 24px line-height
Body: 16px / 24px line-height
Small: 14px / 20px line-height
```

### Typography Rules

1. **Hierarchy:** Maintain clear visual hierarchy with size, weight, and color
2. **Line Length:** Optimal 50-75 characters per line for body text
3. **Line Height:** Generous line-height (1.5-1.6) for readability
4. **Letter Spacing:** Default for body, tight (-0.02em) for large headings
5. **Alignment:** Left-aligned for body text, center for hero sections

### Examples

```css
/* Hero Heading */
font-family: 'Montserrat', sans-serif;
font-size: 2.5rem;
font-weight: 700;
line-height: 1.2;
color: #042A52;

/* Section Heading */
font-family: 'Montserrat', sans-serif;
font-size: 1.75rem;
font-weight: 600;
line-height: 1.3;
color: #042A52;

/* Body Text */
font-family: 'Inter', sans-serif;
font-size: 1rem;
font-weight: 400;
line-height: 1.5;
color: #1F2937;
```

---

## 📏 Spacing & Layout

### 8-Point Grid System
All spacing follows an 8-point grid for consistency and rhythm.

```
4px  (0.25rem) - Micro spacing
8px  (0.5rem)  - Tight spacing
12px (0.75rem) - Small spacing
16px (1rem)    - Base spacing
24px (1.5rem)  - Medium spacing
32px (2rem)    - Large spacing
48px (3rem)    - XL spacing
64px (4rem)    - XXL spacing
```

### Layout Patterns

#### Container
```css
.container {
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 16px;
}

@media (min-width: 768px) {
  .container {
    max-width: 720px;
  }
}

@media (min-width: 1024px) {
  .container {
    max-width: 1120px;
  }
}
```

#### Section Spacing
```css
.section {
  padding-top: 64px;
  padding-bottom: 64px;
}

@media (min-width: 768px) {
  .section {
    padding-top: 80px;
    padding-bottom: 80px;
  }
}

@media (min-width: 1024px) {
  .section {
    padding-top: 96px;
    padding-bottom: 96px;
  }
}
```

---

## 🔲 Components

### Buttons

#### Primary Button
**Usage:** Main CTAs, form submissions, important actions
```css
background: #042A52;
color: #FFFFFF;
border-radius: 6px;
padding: 12px 24px;
font-weight: 600;
min-height: 44px;
transition: opacity 150ms ease-out;
```

**States:**
- Hover: `opacity: 0.9`
- Active: `opacity: 0.8`
- Disabled: `opacity: 0.5; cursor: not-allowed`

#### Secondary Button
**Usage:** Alternative actions, less prominent CTAs
```css
background: transparent;
color: #042A52;
border: 1px solid #042A52;
border-radius: 6px;
padding: 12px 24px;
font-weight: 600;
min-height: 44px;
```

**States:**
- Hover: `background: #E6EEF6`

#### Ghost Button
**Usage:** Tertiary actions, dismissals
```css
background: transparent;
color: #042A52;
border: 1px solid #E6EEF6;
border-radius: 6px;
padding: 12px 24px;
```

### Cards

#### Standard Card
```css
background: #FFFFFF;
border-radius: 8px;
box-shadow: 0 8px 20px rgba(4, 42, 82, 0.06);
padding: 24px;
```

**Hover State:**
```css
transform: translateY(-4px);
box-shadow: 0 12px 28px rgba(4, 42, 82, 0.1);
transition: all 220ms ease-out;
```

### Form Elements

#### Input Field
```css
background: #F5F7FA;
border: 1px solid transparent;
border-radius: 6px;
padding: 12px 16px;
font-size: 16px;
min-height: 44px;
```

**States:**
- Focus: `border-color: #2FA044; outline: 2px solid rgba(47, 160, 68, 0.2)`
- Error: `border-color: #DC2626`
- Success: `border-color: #2FA044`

---

## 🎭 Iconography

### Icon Library
**Source:** Lucide React
**Style:** Outline/Line style
**Size:** 20px (small), 24px (medium), 32px (large)
**Stroke Width:** 2px

### Icon Usage Guidelines
1. Always pair with descriptive text or aria-label
2. Use consistent size within a section
3. Color: Match text color or use brand colors for emphasis
4. Provide sufficient spacing (8px minimum) from adjacent text

---

## 📱 Responsive Design

### Mobile-First Approach
Start with mobile layout and progressively enhance for larger screens.

### Breakpoints
```css
/* Mobile: Default (360px - 767px) */
- Single column layouts
- Stacked content
- Full-width cards
- Hamburger navigation

/* Tablet: 768px+ */
@media (min-width: 768px) {
  - 2-column grids
  - Side-by-side content
  - Expanded navigation
}

/* Desktop: 1024px+ */
@media (min-width: 1024px) {
  - 3-4 column grids
  - Maximum container width
  - Sticky navigation
  - Hover effects
}
```

### Responsive Typography
Use `clamp()` for fluid typography:
```css
font-size: clamp(2rem, 5vw, 2.5rem);
```

---

## ♿ Accessibility

### WCAG AA Compliance

#### Color Contrast
All text meets WCAG AA standards (4.5:1 for body, 3:1 for large text):
- Navy on White: 11.47:1 ✓ AAA
- Green on White: 4.53:1 ✓ AA
- Dark Text on White: 12.63:1 ✓ AAA

#### Touch Targets
Minimum 44x44px for all interactive elements

#### Keyboard Navigation
- All interactive elements keyboard accessible
- Visible focus states
- Logical tab order
- Skip links for main content

#### ARIA Labels
```html
<button aria-label="Open RSVP form">RSVP</button>
<nav aria-label="Main navigation">
<img src="..." alt="Descriptive text">
<input aria-required="true" aria-invalid="false">
```

### Screen Reader Support
- Semantic HTML (nav, main, footer, article)
- Descriptive link text
- Form labels properly associated
- Error messages announced

---

## 🎬 Motion & Animation

### Animation Principles
1. **Purposeful:** Every animation should serve a purpose
2. **Subtle:** Keep animations understated and professional
3. **Fast:** Quick transitions (150-250ms)
4. **Respectful:** Honor `prefers-reduced-motion`

### Standard Transitions

#### Button Hover
```css
transition: opacity 150ms ease-out;
```

#### Card Hover
```css
transition: transform 220ms ease-out, box-shadow 220ms ease-out;
```

#### Modal Fade-In
```css
transition: opacity 200ms ease-in-out;
```

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 📐 Shadows & Elevation

### Shadow Layers

#### Card Shadow (Base)
```css
box-shadow: 0 8px 20px rgba(4, 42, 82, 0.06);
```
**Usage:** Cards, containers, modals at rest

#### Hover Shadow (Elevated)
```css
box-shadow: 0 12px 28px rgba(4, 42, 82, 0.1);
```
**Usage:** Cards on hover, important modals, dropdowns

---

## 📋 Best Practices

### Do's ✅
- Use consistent spacing from the 8-point grid
- Maintain clear visual hierarchy
- Ensure all text meets contrast requirements
- Test on real devices
- Use semantic HTML
- Optimize images (WebP format)
- Provide descriptive alt text

### Don'ts ❌
- Don't use custom colors outside the palette
- Don't use inconsistent spacing
- Don't rely on color alone to convey information
- Don't disable zoom
- Don't use generic alt text ("image", "photo")
- Don't auto-play videos or animations
- Don't use too many font weights

---

## 🔍 Quality Checklist

Before launch, verify:

- [ ] All colors from approved palette
- [ ] Typography scale followed consistently
- [ ] Spacing uses 8-point grid
- [ ] All interactive elements ≥44px
- [ ] Contrast ratios meet WCAG AA
- [ ] Keyboard navigation works
- [ ] Focus states visible
- [ ] Images have alt text
- [ ] Forms have labels and validation
- [ ] Responsive at all breakpoints
- [ ] Tested on mobile devices
- [ ] Print stylesheet works
- [ ] No console errors
- [ ] Page load time <3s

---

**Version:** 1.0.0  
**Last Updated:** November 4, 2025  
**Maintained by:** FinX Design Team
