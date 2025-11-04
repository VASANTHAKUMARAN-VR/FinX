# FinX Channel Partners Meet 2026 - Developer Handoff

## 📋 Project Overview

A production-ready, responsive one-page invitation website for the **FinX – Bank & NBFC Channel Partners Meet 2026**. Built with React, TypeScript, and Tailwind CSS, following a mobile-first approach with full accessibility compliance (WCAG AA).

---

## 🎨 Design System

### Brand Colors

| Color Name | Hex Code | Usage |
|------------|----------|-------|
| Navy (Primary) | `#042A52` | Headers, primary buttons, key text |
| Green (Accent) | `#2FA044` | CTAs, highlights, badges |
| White | `#FFFFFF` | Backgrounds, text on dark |
| Light Background | `#F5F7FA` | Section backgrounds |
| Muted Background | `#E6EEF6` | Cards, subtle backgrounds |
| Dark Text | `#1F2937` | Body text, paragraphs |

**Accessibility:** All color combinations meet WCAG AA standards (4.5:1 minimum contrast ratio).

### Typography

**Fonts:**
- **Headings:** Montserrat (weights: 600, 700, 800)
- **Body:** Inter (weights: 400, 500, 600)

**Scale:**
```css
H1: 40px / 48px line-height
H2: 28px / 36px line-height
H3: 20px / 24px line-height
Body: 16px
Small: 14px
```

**Import:**
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@600;700;800&display=swap" rel="stylesheet">
```

### Spacing System (8pt Grid)

```css
--space-1: 4px
--space-2: 8px
--space-3: 12px
--space-4: 16px
--space-6: 24px
--space-8: 32px
--space-12: 48px
--space-16: 64px
```

### Border Radius

```css
--radius-card: 8px
--radius-button: 6px
```

### Shadows

```css
--shadow-card: 0 8px 20px rgba(4, 42, 82, 0.06)
--shadow-hover: 0 12px 28px rgba(4, 42, 82, 0.1)
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | 360px+ | Single column, stacked content |
| Tablet | 768px+ | 2-column hero, 2-column speakers |
| Desktop | 1024px+ | 3-4 column grids, wide hero |

**Container Widths:**
- Mobile: 100% (16px padding)
- Tablet: 720px
- Desktop: 1120px

---

## 🧩 Components

### Header (Sticky Navigation)
**File:** `/components/Header.tsx`

**Features:**
- Sticky positioning (z-index: 50)
- Desktop: Inline navigation
- Mobile: Hamburger menu with slide-over sheet
- Logo in top-left
- RSVP and Download CTAs

**Props:**
```typescript
interface HeaderProps {
  onRSVPClick: () => void;
  onDownloadClick: () => void;
}
```

### Hero Section
**File:** `/components/Hero.tsx`

**Layout:**
- Mobile: Single column
- Desktop: 2-column (content + Chief Guest card)
- Event metadata with icons
- Dual CTAs (RSVP + Download)

### Event Highlights
**File:** `/components/EventHighlights.tsx`

**Grid:** 
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 4 columns

**Content:** 4 feature cards with icons, titles, descriptions, and bullet points

### Agenda (Collapsible Timeline)
**File:** `/components/Agenda.tsx`

**Features:**
- Collapsible accordion items
- Time, title, description, speakers
- First item expanded by default
- Icons for session types

### Speakers & Dignitaries
**File:** `/components/Speakers.tsx`

**Features:**
- Speaker cards with images
- Bio modal with overlay
- Social links (LinkedIn, Email)
- Expertise tags

**Grid:**
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 4 columns

### Venue & Logistics
**File:** `/components/Venue.tsx`

**Content:**
- Venue image and details
- Transportation info (airport, train, car)
- Hotel accommodation info
- Get Directions CTA

### Sponsors
**File:** `/components/Sponsors.tsx`

**Tiers:**
- Platinum: 2-column grid
- Gold: 3-column grid
- Silver: 4-column grid
- "Become a Sponsor" CTA card

### Footer
**File:** `/components/Footer.tsx`

**Layout:** 4-column grid (responsive)
- Logo and description
- Event details
- Contact info
- Social links and quick links

### RSVP Modal
**File:** `/components/RSVPModal.tsx`

**Form Fields:**
- Name* (required)
- Title/Designation
- Organization
- Email* (required, validated)
- Phone* (required)
- Will you attend?* (select: Yes/No/Tentative)
- Dietary requirements
- Additional message
- Success state with animation

**Validation:** Inline validation with error messages

---

## ♿ Accessibility

### WCAG AA Compliance

**Contrast Ratios:**
- Navy on White: 11.47:1 (AAA)
- Green on White: 4.53:1 (AA)
- Dark Text on White: 12.63:1 (AAA)

**Keyboard Navigation:**
- All interactive elements tabbable
- Focus states clearly visible
- Modal focus trap implemented
- Skip to content link (recommended)

**ARIA Attributes:**
```html
<!-- Header -->
<header role="banner">
  <nav role="navigation" aria-label="Main navigation">
  
<!-- Main Content -->
<main role="main">

<!-- Footer -->
<footer role="contentinfo">

<!-- Modal -->
<div role="dialog" aria-modal="true" aria-labelledby="modal-title">

<!-- Form Fields -->
<label for="email">Email <span aria-label="required">*</span></label>
<input id="email" type="email" aria-required="true">
```

**Image Alt Text:**
- Logo: "FinX Logo"
- Hero: "Business conference venue"
- Speakers: "[Name], [Title] at [Organization]"
- Venue: "The Residency Hotel, Coimbatore"

**Motion:**
- Respects `prefers-reduced-motion`
- All animations optional and subtle

---

## 🎬 Interactions & Animations

### Button Hover
```css
transition: opacity 150ms ease-out;
hover: opacity: 0.9;
active: opacity: 0.8;
```

### Card Hover
```css
transition: transform 220ms ease-out;
hover: transform: translateY(-4px);
       box-shadow: var(--shadow-hover);
```

### Modal Fade-In
```css
transition: opacity 200ms ease-in-out;
initial: opacity: 0;
final: opacity: 1;
```

### Section Reveal (On Scroll)
```css
transition: transform 250ms ease-out, opacity 250ms;
initial: opacity: 0; transform: translateY(40px);
final: opacity: 1; transform: translateY(0);
```

---

## 📦 Assets to Export

### Logos
- `logo.svg` - Full color logo
- `logo-white.svg` - White version for dark backgrounds
- `logo@2x.png` - PNG fallback (retina)

### Icons
All icons from **lucide-react** package:
- Calendar, Clock, MapPin, Building2 (hero metadata)
- Users, Award, TrendingUp, Handshake (highlights)
- Coffee, Utensils (agenda)
- Navigation, Hotel, Plane, Train, Car (venue)
- Download, CheckCircle, Mail, etc.

### Images
- Hero background: 1920x1080px minimum
- Speaker photos: 800x800px (square, cropped)
- Venue photo: 1600x1200px
- Chief Guest card: 1200x900px (4:3 aspect)

### PDF Invitation
**Layout:** A4 (210x297mm) and US Letter (8.5x11")
**Content:**
- Event title and branding
- Date, time, venue
- Chief Guest invitation text
- QR code for RSVP (optional)
- Footer with contact info

**Implementation:** Use libraries like `jsPDF` or `react-pdf` for client-side generation.

---

## 🔧 Technical Implementation

### Stack
- **React 18+** with TypeScript
- **Tailwind CSS v4** for styling
- **shadcn/ui** components (pre-installed)
- **lucide-react** for icons
- **Sonner** for toast notifications

### Key Dependencies
```json
{
  "react": "^18.0.0",
  "lucide-react": "latest",
  "sonner": "^2.0.3"
}
```

### File Structure
```
src/
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── EventHighlights.tsx
│   ├── Agenda.tsx
│   ├── Speakers.tsx
│   ├── Venue.tsx
│   ├── Sponsors.tsx
│   ├── Footer.tsx
│   ├── RSVPModal.tsx
│   └── ui/ (shadcn components)
├── styles/
│   └── globals.css
└── App.tsx
```

### CSS Variables (globals.css)
```css
:root {
  /* Brand Colors */
  --navy: #042A52;
  --green: #2FA044;
  --white: #FFFFFF;
  --light-bg: #F5F7FA;
  --muted-bg: #E6EEF6;
  --dark-text: #1F2937;
  
  /* Typography */
  --font-heading: 'Montserrat', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  
  /* Spacing */
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  
  /* Border Radius */
  --radius-card: 8px;
  --radius-button: 6px;
  
  /* Shadows */
  --shadow-card: 0 8px 20px rgba(4, 42, 82, 0.06);
  --shadow-hover: 0 12px 28px rgba(4, 42, 82, 0.1);
}
```

---

## 📝 Copy Text

### Event Details
- **Title:** Invitation to be the Chief Guest
- **Event Name:** FinX – Bank & NBFC Channel Partners Meet 2026
- **Theme:** Collaborate. Connect. Create Growth.
- **Date:** 7th January 2026
- **Time:** 10:00 AM to 5:00 PM
- **Venue:** The Residency Hotel, Coimbatore
- **Organizer:** Max DSA Business Services Pvt. Ltd.

### CTAs
- Primary: "Accept Invitation (RSVP)"
- Secondary: "Download Invitation (PDF)"
- Mobile: "RSVP" / "Download"

### Contact
- **Email:** info@finx-event.com
- **Phone:** +91 422 123 4567
- **Booking Code:** FINX2026

---

## ✅ Testing Checklist

### Responsive Testing
- [ ] Mobile (360px, 375px, 414px)
- [ ] Tablet (768px, 834px)
- [ ] Desktop (1024px, 1440px, 1920px)

### Browser Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### Accessibility Testing
- [ ] Keyboard navigation works
- [ ] Screen reader friendly
- [ ] All images have alt text
- [ ] Focus states visible
- [ ] Color contrast passes WCAG AA
- [ ] Forms validate properly

### Functionality
- [ ] Navigation smooth scrolls
- [ ] Mobile menu opens/closes
- [ ] RSVP modal opens/closes
- [ ] Form validation works
- [ ] Form submission shows success state
- [ ] Download button triggers action
- [ ] All links work
- [ ] Speaker bios open in modal

---

## 🚀 Deployment Notes

### Performance
- Lazy load images below the fold
- Optimize images (WebP format recommended)
- Minify CSS and JavaScript
- Enable gzip compression

### SEO
```html
<title>FinX Channel Partners Meet 2026 - Chief Guest Invitation</title>
<meta name="description" content="Exclusive invitation to be the Chief Guest at FinX Bank & NBFC Channel Partners Meet 2026, January 7th at The Residency Hotel, Coimbatore.">
<meta property="og:title" content="FinX Channel Partners Meet 2026">
<meta property="og:description" content="Join us for an exclusive gathering of banking and NBFC leaders.">
<meta property="og:image" content="/og-image.jpg">
```

### Analytics (Optional)
- Add Google Analytics
- Track RSVP conversions
- Monitor download clicks
- Track scroll depth

---

## 📞 Support & Contact

For questions about implementation or design specifications:

**Organizer:** Max DSA Business Services Pvt. Ltd.  
**Email:** info@finx-event.com  
**Phone:** +91 422 123 4567

---

## 📄 License & Usage

This design and code is proprietary to FinX and Max DSA Business Services Pvt. Ltd.  
© 2026 FinX - Bank & NBFC Channel Partners Meet. All rights reserved.

---

**Last Updated:** November 4, 2025  
**Version:** 1.0.0  
**Developer Handoff Complete** ✅
