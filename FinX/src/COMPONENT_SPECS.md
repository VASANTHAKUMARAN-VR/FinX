# Component Specifications

Complete technical specifications for all components in the FinX invitation website.

---

## Header Component

**File:** `/components/Header.tsx`

### Specifications

**Height:** 
- Mobile: 64px (h-16)
- Desktop: 80px (h-20)

**Position:** Sticky (top: 0, z-index: 50)

**Background:** White with subtle shadow

### Elements

1. **Logo** (Left)
   - Navy background with green circle
   - "FinX" text in white
   - Size: 32px height
   - Linked to page top

2. **Navigation** (Center - Desktop only)
   - Links: Agenda, Speakers, Venue, Sponsors, RSVP
   - Font: Inter, 14px, weight 500
   - Color: #1F2937
   - Hover: #042A52
   - Smooth scroll to sections

3. **CTAs** (Right - Desktop)
   - Download: Ghost button
   - RSVP: Primary button

4. **Mobile Menu** (Mobile only)
   - Hamburger icon (24px)
   - Slide-over sheet from right
   - Width: 280px
   - Includes all nav links + CTAs stacked

### Props
```typescript
interface HeaderProps {
  onRSVPClick: () => void;
  onDownloadClick: () => void;
}
```

### Behavior
- Sticky on scroll
- Mobile menu closes on link click
- Smooth scroll to anchored sections
- Active state on current section (optional enhancement)

---

## Hero Component

**File:** `/components/Hero.tsx`

### Layout

**Mobile:** Single column
**Desktop:** 2-column grid (60% / 40%)

**Background:** Light gray (#F5F7FA) with subtle pattern overlay

### Left Column

1. **Badge**
   - "Exclusive Invitation"
   - Green background (#2FA044)
   - White text
   - Rounded full

2. **Headings**
   - H1: "Invitation to be the Chief Guest"
   - Font: Montserrat, 40px (responsive clamp)
   - Color: Navy (#042A52)
   
   - H2: "FinX – Bank & NBFC Channel Partners Meet 2026"
   - Font: Montserrat, 28px
   - Color: Dark text

3. **Theme**
   - "Theme: Collaborate. Connect. Create Growth."
   - Font: Montserrat, 20px
   - Color: Green

4. **Event Metadata Grid** (2x2)
   - Date: Calendar icon + "7th January 2026"
   - Time: Clock icon + "10:00 AM - 5:00 PM"
   - Venue: MapPin icon + "The Residency Hotel, Coimbatore"
   - Organizer: Building icon + "Max DSA Business Services Pvt. Ltd."
   
   Icon backgrounds: Muted gray (#E6EEF6)
   Icon color: Navy

5. **CTAs**
   - Primary: "Accept Invitation (RSVP)" with CheckCircle icon
   - Secondary: "Download Invitation (PDF)" with Download icon
   - Stacked on mobile, side-by-side on tablet+

### Right Column

**Chief Guest Card**
- White background
- 8px border radius
- Card shadow
- Image: 4:3 aspect ratio
- Badge overlay: "Chief Guest"
- Content: 24px padding
  - Heading: "Your Honored Presence"
  - Description text
  - CTA: "Confirm Your Attendance"

**Desktop:** Sticky positioning (top: 96px)

### Props
```typescript
interface HeroProps {
  onRSVPClick: () => void;
  onDownloadClick: () => void;
}
```

---

## Event Highlights Component

**File:** `/components/EventHighlights.tsx`

### Layout

**Grid:**
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 4 columns
- Gap: 24px

### Card Structure

1. **Icon Background**
   - 48px circle
   - Muted gray background
   - Colored icon (green)

2. **Content**
   - H3: Feature title (Montserrat, 20px, navy)
   - Description: 14px, muted
   - Bullet points: Green dots, 14px text

3. **Hover State**
   - translateY(-4px)
   - Enhanced shadow

### Content

1. Panel Discussions (Users icon)
2. Networking Opportunities (Handshake icon)
3. Partner Awards (Award icon)
4. Market Outlook (TrendingUp icon)

Each with 3 bullet points.

---

## Agenda Component

**File:** `/components/Agenda.tsx`

### Layout

**Container:** Max-width 896px (4xl), centered
**Spacing:** 16px between items

### Collapsible Items

**Structure:**
- Icon (48px circle with muted bg)
- Time (green text, 14px)
- Title (Montserrat, 18px, navy)
- Description (14px, muted)
- Expand/collapse chevron

**Expanded State:**
- Full description
- Speaker/session list with bullet points
- Border-top separator

**Default:** First item expanded

### 9 Time Slots

1. 9:30 AM - Registration (Coffee icon)
2. 10:00 AM - Inauguration (Users icon)
3. 10:30 AM - Panel Discussion (Users icon)
4. 11:30 AM - Success Stories (Users icon)
5. 12:30 PM - Lunch (Utensils icon)
6. 1:30 PM - Market Outlook (Users icon)
7. 2:30 PM - Awards (Award icon)
8. 3:30 PM - High Tea (Coffee icon)
9. 4:00 PM - Roundtable (Users icon)

---

## Speakers Component

**File:** `/components/Speakers.tsx`

### Grid Layout

- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 4 columns
- Gap: 24px

### Speaker Card

**Structure:**
1. Image: Square aspect ratio, object-cover
2. Name: Montserrat, 18px, navy
3. Title: 14px, green
4. Organization: 14px, muted
5. CTA: "View Bio" button (primary)

**Hover:** Card lifts, image scales (1.05)

### Bio Modal

**Trigger:** "View Bio" button

**Content:**
- Profile image (80x80px, rounded)
- Name, title, organization
- Biography paragraph
- Expertise tags (badges)
- Social links: LinkedIn, Email (optional)

**Size:** Max-width 600px

### 4 Sample Speakers Included

---

## Venue Component

**File:** `/components/Venue.tsx`

### Layout

**Desktop:** 2-column grid (50/50)
**Mobile:** Stacked

### Left Column - Venue Card

1. **Image:** Venue photo, 4:3 aspect
   - Gradient overlay
   - Text overlay with MapPin icon
   - Venue name and address

2. **About Section:** Venue description

3. **CTA:** "Get Directions" (opens Google Maps)

### Right Column - Logistics

1. **How to Reach** (3 info cards)
   - Airport: Plane icon
   - Railway: Train icon
   - Hotel: Hotel icon
   
   Each with distance and time

2. **Parking Card** (muted background)
   - Car icon
   - Parking info

3. **Accommodation Card** (bordered left with green)
   - Booking code
   - Contact details

---

## Sponsors Component

**File:** `/components/Sponsors.tsx`

### Tier Structure

**Platinum Sponsors**
- 2-column grid
- Height: 80px (h-20)

**Gold Sponsors**
- 3-column grid
- Height: 64px (h-16)

**Silver Sponsors**
- 4-column grid (2 on mobile)
- Height: 48px (h-12)

### Sponsor Logo Box

- White background
- Border: 1px muted gray
- Centered content
- Building2 icon + name (placeholder)
- Hover: scale(1.05)

### Become a Sponsor CTA

**Card:**
- Navy background
- White text
- Centered content
- Email CTA button (green)

---

## Footer Component

**File:** `/components/Footer.tsx`

### Layout

**Grid:** 4 columns (responsive to 2 columns on tablet, 1 on mobile)

**Background:** Navy (#042A52)
**Text:** White

### Sections

1. **Logo & Description**
   - FinX logo (white variant)
   - Brief description

2. **Event Details**
   - Date, time, venue, location

3. **Contact Info**
   - Organizer name
   - Email (linked)
   - Phone (linked)

4. **Social & Links**
   - Social icons (LinkedIn, Twitter, Facebook, Instagram)
   - Quick links (Agenda, Speakers, Venue)

### Bottom Bar

- Copyright
- Privacy Policy / Terms links

**Styling:**
- Border-top: rgba(255,255,255,0.1)
- Opacity: 0.7 for secondary text

---

## RSVP Modal Component

**File:** `/components/RSVPModal.tsx`

### Form Fields

1. **Name*** (required)
   - Input, full width
   - Validation: Not empty

2. **Title/Designation**
   - Input, optional

3. **Organization**
   - Input, optional

4. **Email*** (required)
   - Input, email type
   - Validation: Valid email format

5. **Phone*** (required)
   - Input, tel type
   - Validation: Not empty

6. **Will you attend?*** (required)
   - Select dropdown
   - Options: Yes / No / Tentative

7. **Dietary Requirements**
   - Input, optional

8. **Additional Message**
   - Textarea, 4 rows, optional

### Form Behavior

**Validation:**
- Inline validation on blur
- Red border for errors
- Error message below field
- Required fields marked with *

**Submission:**
- Primary button: "Submit RSVP"
- Secondary button: "Cancel"
- On success: Show success state with CheckCircle icon
- Auto-close after 3 seconds

**Success State:**
- Green checkmark (64px)
- Success message
- Auto-dismiss

### Modal Specs

- Max-width: 600px
- Max-height: 90vh
- Scrollable content
- Focus trap
- Close on backdrop click
- Close button (X)

---

## Printable Invitation Component

**File:** `/components/PrintableInvitation.tsx`

### Print Specifications

**Page Size:** A4 (210x297mm)
**Margins:** 20mm all sides
**Orientation:** Portrait

### Content Structure

1. **Header**
   - FinX logo (left)
   - Invitation ID (right)

2. **Main Content**
   - Badge: "Exclusive Chief Guest Invitation"
   - H1: "Invitation to be the Chief Guest"
   - H2: Event name
   - Description paragraph
   - Theme

3. **Event Details Grid** (2x2)
   - Date, time, venue, organizer (with icons)

4. **Event Highlights** (boxed section)
   - 4 bullet points

5. **RSVP Instructions** (navy box)
   - Deadline
   - Contact details

6. **Footer**
   - Organizer info
   - Copyright

### Print Styles

```css
@media print {
  .print-invitation {
    display: block !important;
  }
  
  .print:hidden {
    display: none !important;
  }
}
```

---

## Component Checklist

### For Each Component

- [ ] TypeScript interfaces defined
- [ ] Props documented
- [ ] Responsive breakpoints implemented
- [ ] Accessibility attributes added
- [ ] Keyboard navigation tested
- [ ] Focus states visible
- [ ] Hover states defined
- [ ] Loading states (if applicable)
- [ ] Error states (if applicable)
- [ ] Empty states (if applicable)
- [ ] Touch targets ≥44px
- [ ] Color contrast verified
- [ ] Alt text provided
- [ ] ARIA labels added
- [ ] Semantic HTML used

---

**Version:** 1.0.0  
**Last Updated:** November 4, 2025
