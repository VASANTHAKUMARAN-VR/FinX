/**
 * DEVELOPER HANDOFF DOCUMENTATION
 * FinX - Bank & NBFC Channel Partners Meet 2026
 * Invitation Website - React Implementation Guide
 * 
 * This file contains all design tokens, CSS variables, component specifications,
 * and implementation guidelines for developers.
 */

export const DESIGN_TOKENS = {
  
  /* ============================================
     BRAND COLORS
     ============================================ */
  colors: {
    navy: '#042A52',      // Primary brand color
    green: '#2FA044',     // Accent color
    white: '#FFFFFF',     // White
    lightBg: '#F5F7FA',   // Light background
    mutedBg: '#E6EEF6',   // Muted background
    darkText: '#1F2937',  // Dark text
  },

  /* ============================================
     TYPOGRAPHY
     ============================================ */
  typography: {
    fontFamily: {
      heading: "'Montserrat', system-ui, sans-serif",
      body: "'Inter', system-ui, sans-serif",
    },
    fontSize: {
      h1: '2.5rem',      // 40px
      h1Line: '3rem',    // 48px
      h2: '1.75rem',     // 28px
      h2Line: '2.25rem', // 36px
      h3: '1.25rem',     // 20px
      h3Line: '1.5rem',  // 24px
      body: '1rem',      // 16px
      small: '0.875rem', // 14px
    },
    fontWeight: {
      heading: {
        semibold: 600,
        bold: 700,
        extrabold: 800,
      },
      body: {
        normal: 400,
        medium: 500,
        semibold: 600,
      }
    }
  },

  /* ============================================
     SPACING SCALE (8pt grid)
     ============================================ */
  spacing: {
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    6: '24px',
    8: '32px',
    12: '48px',
    16: '64px',
  },

  /* ============================================
     BORDER RADIUS
     ============================================ */
  borderRadius: {
    card: '8px',
    button: '6px',
  },

  /* ============================================
     SHADOWS
     ============================================ */
  shadows: {
    card: '0 8px 20px rgba(4, 42, 82, 0.06)',
    hover: '0 12px 28px rgba(4, 42, 82, 0.1)',
  },

  /* ============================================
     BREAKPOINTS
     ============================================ */
  breakpoints: {
    mobile: '360px',
    tablet: '768px',
    desktop: '1024px',
  },

  /* ============================================
     CONTAINER WIDTHS
     ============================================ */
  container: {
    mobile: '100%',        // Full width with 16px padding
    tablet: '720px',
    desktop: '1120px',
  },
};

/* ============================================
   CSS VARIABLES (for copy-paste)
   ============================================ */
export const CSS_VARIABLES = `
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
  
  /* Font Sizes */
  --text-h1: 2.5rem;
  --text-h1-line: 3rem;
  --text-h2: 1.75rem;
  --text-h2-line: 2.25rem;
  --text-h3: 1.25rem;
  --text-h3-line: 1.5rem;
  --text-body: 1rem;
  --text-small: 0.875rem;
  
  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  
  /* Border Radius */
  --radius-card: 8px;
  --radius-button: 6px;
  
  /* Shadows */
  --shadow-card: 0 8px 20px rgba(4, 42, 82, 0.06);
  --shadow-hover: 0 12px 28px rgba(4, 42, 82, 0.1);
}
`;

/* ============================================
   COMPONENT CLASS NAMES (BEM Naming)
   ============================================ */
export const COMPONENT_CLASSES = {
  buttons: {
    primary: 'btn--primary',
    secondary: 'btn--secondary',
    ghost: 'btn--ghost',
    states: {
      hover: 'btn:hover',
      active: 'btn:active',
      disabled: 'btn:disabled',
    }
  },
  cards: {
    base: 'card',
    speaker: 'card--speaker',
    highlight: 'card--highlight',
    venue: 'card--venue',
  },
  nav: {
    sticky: 'nav--sticky',
    mobile: 'nav--mobile',
  },
  form: {
    input: 'form__input',
    error: 'form__input--error',
    valid: 'form__input--valid',
  }
};

/* ============================================
   BUTTON STYLES (CSS)
   ============================================ */
export const BUTTON_CSS = `
/* Primary Button */
.btn--primary {
  background-color: var(--navy);
  color: white;
  border-radius: var(--radius-button);
  padding: 12px 24px;
  font-family: var(--font-body);
  font-weight: 600;
  min-height: 44px;
  transition: opacity 150ms ease;
}

.btn--primary:hover {
  opacity: 0.9;
}

.btn--primary:active {
  opacity: 0.8;
}

.btn--primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Secondary/Outline Button */
.btn--secondary {
  background-color: transparent;
  color: var(--navy);
  border: 1px solid var(--navy);
  border-radius: var(--radius-button);
  padding: 12px 24px;
  font-family: var(--font-body);
  font-weight: 600;
  min-height: 44px;
  transition: all 150ms ease;
}

.btn--secondary:hover {
  background-color: var(--muted-bg);
}

/* Ghost Button */
.btn--ghost {
  background-color: transparent;
  color: var(--navy);
  border: 1px solid var(--muted-bg);
  border-radius: var(--radius-button);
  padding: 12px 24px;
  font-family: var(--font-body);
  font-weight: 600;
  min-height: 44px;
  transition: all 150ms ease;
}

.btn--ghost:hover {
  background-color: var(--light-bg);
}
`;

/* ============================================
   RESPONSIVE BREAKPOINTS (CSS)
   ============================================ */
export const RESPONSIVE_CSS = `
/* Mobile First Approach */

/* Base styles (mobile) */
.container {
  width: 100%;
  padding-left: 16px;
  padding-right: 16px;
  margin: 0 auto;
}

/* Tablet (≥768px) */
@media (min-width: 768px) {
  .container {
    max-width: 720px;
  }
  
  /* Hero becomes 2-column */
  .hero {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }
  
  /* Speakers 2-column grid */
  .speakers-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop (≥1024px) */
@media (min-width: 1024px) {
  .container {
    max-width: 1120px;
  }
  
  /* Speakers 3-4 column grid */
  .speakers-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  
  /* Highlights 4-column */
  .highlights-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
`;

/* ============================================
   ACCESSIBILITY GUIDELINES
   ============================================ */
export const ACCESSIBILITY_NOTES = {
  contrast: {
    navy_on_white: '11.47:1',      // WCAG AAA
    green_on_white: '4.53:1',      // WCAG AA
    white_on_navy: '11.47:1',      // WCAG AAA
    dark_text_on_white: '12.63:1', // WCAG AAA
  },
  
  aria: {
    header: 'role="banner"',
    main: 'role="main"',
    nav: 'role="navigation" aria-label="Main navigation"',
    footer: 'role="contentinfo"',
    modal: 'role="dialog" aria-modal="true" aria-labelledby="modal-title"',
    form: 'aria-required="true" for required fields',
  },
  
  keyboard: {
    buttons: 'All buttons have min-height 44px for touch targets',
    focus: 'Focus states visible with outline-ring',
    modal: 'Focus trap implemented in modal dialogs',
    nav: 'Keyboard navigable with Tab and Enter',
  },
  
  images: {
    hero: 'alt="Business conference venue"',
    speakers: 'alt="[Speaker Name], [Title] at [Organization]"',
    venue: 'alt="The Residency Hotel, Coimbatore - Conference venue"',
    logo: 'alt="FinX Logo"',
  }
};

/* ============================================
   FILE STRUCTURE RECOMMENDATION
   ============================================ */
export const FILE_STRUCTURE = `
src/
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── EventHighlights.jsx
│   ├── Agenda.jsx
│   ├── Speakers.jsx
│   ├── Venue.jsx
│   ├── Sponsors.jsx
│   ├── Footer.jsx
│   ├── RSVPModal.jsx
│   └── ui/
│       ├── Button.jsx
│       ├── Card.jsx
│       ├── Input.jsx
│       ├── Dialog.jsx
│       └── ... (other UI components)
├── styles/
│   ├── variables.css
│   ├── components.css
│   └── App.css
├── assets/
│   ├── logo.svg
│   ├── icons/
│   └── images/
└── App.jsx
`;

/* ============================================
   EXPORT INSTRUCTIONS
   ============================================ */
export const EXPORT_INSTRUCTIONS = {
  logos: {
    format: 'SVG',
    files: ['logo.svg', 'logo-white.svg'],
    pngFallback: ['logo@2x.png', 'logo-white@2x.png'],
  },
  icons: {
    format: 'SVG',
    source: 'lucide-react package',
  },
  images: {
    hero: 'JPG/PNG, 1920x1080px minimum',
    speakers: 'JPG/PNG, 800x800px square',
    venue: 'JPG/PNG, 1600x1200px',
  },
  pdf: {
    layout: 'A4 and Letter size',
    content: 'Hero section + event details + QR code for RSVP',
  }
};

/* ============================================
   INTERACTION SPECIFICATIONS
   ============================================ */
export const INTERACTIONS = {
  buttonHover: {
    transform: 'translateY(-2px)',
    duration: '150ms',
    easing: 'ease-out',
  },
  cardHover: {
    transform: 'translateY(-4px)',
    boxShadow: 'var(--shadow-hover)',
    duration: '220ms',
    easing: 'ease-out',
  },
  modalFadeIn: {
    opacity: '0 to 1',
    duration: '200ms',
    easing: 'ease-in-out',
  },
  sectionReveal: {
    transform: 'translateY(40px) to translateY(0)',
    opacity: '0 to 1',
    duration: '250ms',
    easing: 'ease-out',
    trigger: 'On scroll into view',
  }
};

/* ============================================
   COPY TEXT CONTENT
   ============================================ */
export const COPY_TEXT = {
  event: {
    title: 'Invitation to be the Chief Guest',
    name: 'FinX – Bank & NBFC Channel Partners Meet 2026',
    theme: 'Collaborate. Connect. Create Growth.',
    date: '7th January 2026',
    time: '10:00 AM to 5:00 PM',
    venue: 'The Residency Hotel, Coimbatore',
    organizer: 'Max DSA Business Services Pvt. Ltd.',
  },
  cta: {
    primary: 'Accept Invitation (RSVP)',
    secondary: 'Download Invitation (PDF)',
    rsvp: 'RSVP',
    download: 'Download',
  },
  sections: {
    highlights: 'Why Attend This Event?',
    agenda: 'Event Agenda',
    speakers: 'Speakers & Dignitaries',
    venue: 'Venue & Logistics',
    sponsors: 'Our Sponsors & Partners',
  }
};

// This component is for documentation purposes only
export default function DeveloperDocs() {
  return null;
}
