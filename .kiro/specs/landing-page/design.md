# Design Document: Landing Page

## Architecture Overview

The PaHoy landing page is a single-page scrolling website built with vanilla HTML, CSS, and JavaScript. The architecture follows a mobile-first, progressive-enhancement approach with three files:

- **index.html** — Semantic HTML structure with all content
- **styles.css** — CSS custom properties, layout, animations, responsive rules
- **main.js** — IntersectionObserver for scroll animations, smooth scrolling, navigation behavior

No build tools, bundlers, or external dependencies are used.

---

## File Structure

```
/
├── index.html          # Single HTML document with all sections
├── styles.css          # Complete stylesheet (extends existing custom properties)
├── main.js             # JavaScript for scroll animations and navigation
├── Logos/
│   ├── BigLogo.png     # Hero section logo
│   └── IconLogo.png    # Navigation/footer logo
├── Photos/
│   ├── Aidnes.jpeg
│   ├── Fares.jpeg
│   ├── Guish.jpeg
│   ├── Juan.jpeg
│   └── Rizcalla.jpeg
└── BRAND.md            # Brand reference (not deployed)
```

---

## HTML Semantic Structure

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>PaHoy — El talento de tu comunidad</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="site-header">
    <nav class="nav" aria-label="Navegación principal">
      <img src="Logos/IconLogo.png" alt="PaHoy logo" class="nav__logo">
      <ul class="nav__list">
        <li><a href="#about">Qué es</a></li>
        <li><a href="#how-it-works">Cómo funciona</a></li>
        <li><a href="#values">Valores</a></li>
        <li><a href="#team">Equipo</a></li>
        <li><a href="#cta">Únete</a></li>
      </ul>
      <button class="nav__toggle" aria-label="Abrir menú" aria-expanded="false">
        <span class="nav__toggle-bar"></span>
        <span class="nav__toggle-bar"></span>
        <span class="nav__toggle-bar"></span>
      </button>
    </nav>
  </header>

  <main>
    <section id="hero" class="hero">
      <!-- BigLogo, tagline h1, load animation -->
    </section>

    <section id="about" class="about scroll-animate">
      <!-- h2: Qué es PaHoy, description paragraphs -->
    </section>

    <section id="how-it-works" class="how-it-works scroll-animate">
      <!-- h2: Cómo funciona, step cards -->
    </section>

    <section id="values" class="values scroll-animate">
      <!-- h2: Nuestros Valores, value cards grid -->
    </section>

    <section id="team" class="team scroll-animate">
      <!-- h2: Equipo, team cards grid -->
    </section>

    <section id="cta" class="cta scroll-animate">
      <!-- h2: CTA heading, action button -->
    </section>
  </main>

  <footer class="site-footer">
    <img src="Logos/IconLogo.png" alt="PaHoy logo" class="footer__logo">
    <p>&copy; 2025 PaHoy. Todos los derechos reservados.</p>
  </footer>

  <script src="main.js"></script>
</body>
</html>
```

### Heading Hierarchy

```
h1 — Hero tagline (single h1 per page)
  h2 — Qué es PaHoy
  h2 — Cómo funciona
  h2 — Nuestros Valores
  h2 — Equipo
  h2 — CTA heading
```

No heading levels are skipped.

---

## CSS Architecture

### Custom Properties (extending existing styles.css)

The existing `styles.css` already defines the brand palette variables. The full stylesheet will build upon these:

```css
:root {
  /* Existing brand palette variables remain unchanged */

  /* Layout tokens */
  --max-width: 1200px;
  --section-padding: 5rem 1.5rem;
  --section-padding-mobile: 3rem 1rem;
  --border-radius: 12px;
  --card-radius: 16px;

  /* Animation tokens */
  --transition-base: 0.3s ease;
  --animation-duration: 0.6s;
  --animation-delay-step: 0.1s;

  /* Spacing */
  --space-xs: 0.5rem;
  --space-sm: 1rem;
  --space-md: 1.5rem;
  --space-lg: 2rem;
  --space-xl: 3rem;
  --space-xxl: 5rem;
}
```

### Layout Approach

- **CSS Grid** for section-level card layouts (team cards, value cards)
- **Flexbox** for navigation, step indicators, and inline component alignment
- **Container pattern** with `max-width` and auto margins for content centering

### Responsive Breakpoints

```css
/* Mobile-first base styles (< 768px): single column */

@media (min-width: 768px) {
  /* Tablet: 2-column grids for cards, expanded nav */
}

@media (min-width: 1024px) {
  /* Desktop: 3-column grids, larger typography */
}

@media (min-width: 1280px) {
  /* Wide desktop: max-width container, comfortable spacing */
}
```

### Animation System

```css
/* Scroll animation base state */
.scroll-animate {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity var(--animation-duration) ease,
              transform var(--animation-duration) ease;
}

/* Visible state (added by IntersectionObserver) */
.scroll-animate.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Staggered children */
.scroll-animate.visible .scroll-child:nth-child(1) { transition-delay: 0s; }
.scroll-animate.visible .scroll-child:nth-child(2) { transition-delay: 0.1s; }
.scroll-animate.visible .scroll-child:nth-child(3) { transition-delay: 0.15s; }
/* ... */

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  .scroll-animate {
    opacity: 1;
    transform: none;
    transition: none;
  }
  .scroll-animate.visible .scroll-child {
    transition-delay: 0s;
    transition: none;
  }
}
```

### Component Patterns

#### Team Card

```css
.team-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: var(--space-lg);
  border-radius: var(--card-radius);
  background: var(--color-white);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform var(--transition-base),
              box-shadow var(--transition-base);
}

.team-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.team-card__photo {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--color-border);
}

.team-card__name {
  font-weight: 600;
  color: var(--color-text);
  margin-top: var(--space-sm);
}

.team-card__role {
  color: var(--color-text-light);
  font-size: 0.9rem;
}
```

#### Value Card

```css
.value-card {
  padding: var(--space-lg);
  border-radius: var(--border-radius);
  border: 2px solid var(--color-border);
  text-align: center;
  background: var(--color-white);
}

.value-card__icon {
  color: var(--color-icons);
  font-size: 2rem;
  margin-bottom: var(--space-sm);
}

.value-card__title {
  font-weight: 600;
  color: var(--color-text);
}
```

#### Navigation

```css
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-sm) var(--space-md);
  max-width: var(--max-width);
  margin: 0 auto;
}

/* Mobile: hamburger menu */
.nav__list {
  display: none;
  flex-direction: column;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: var(--color-white);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.nav__list.open {
  display: flex;
}

/* Desktop: inline links */
@media (min-width: 768px) {
  .nav__list {
    display: flex;
    flex-direction: row;
    position: static;
    box-shadow: none;
    gap: var(--space-md);
  }
  .nav__toggle {
    display: none;
  }
}
```

#### CTA Button

```css
.btn-primary {
  display: inline-block;
  padding: var(--space-sm) var(--space-lg);
  background: var(--color-primary);
  color: var(--color-white);
  border: none;
  border-radius: var(--border-radius);
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background var(--transition-base),
              transform var(--transition-base);
  text-decoration: none;
}

.btn-primary:hover {
  background: var(--color-primary-light);
  transform: translateY(-2px);
}

.btn-primary:focus-visible {
  outline: 3px solid var(--color-primary-light);
  outline-offset: 3px;
}
```

---

## JavaScript Architecture

### main.js Module Structure

```javascript
// main.js — No dependencies, vanilla JS

(function () {
  'use strict';

  // =====================
  // 1. Scroll Animations
  // =====================

  function initScrollAnimations() {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const sections = document.querySelectorAll('.scroll-animate');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // =====================
  // 2. Smooth Scrolling
  // =====================

  function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);

        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // Close mobile nav if open
          closeMobileNav();
        }
      });
    });
  }

  // =====================
  // 3. Mobile Navigation
  // =====================

  function initMobileNav() {
    const toggle = document.querySelector('.nav__toggle');
    const navList = document.querySelector('.nav__list');

    if (!toggle || !navList) return;

    toggle.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  function closeMobileNav() {
    const navList = document.querySelector('.nav__list');
    const toggle = document.querySelector('.nav__toggle');
    if (navList) navList.classList.remove('open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  // =====================
  // 4. Hero Animation
  // =====================

  function initHeroAnimation() {
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.classList.add('hero--loaded');
    }
  }

  // =====================
  // Initialize
  // =====================

  document.addEventListener('DOMContentLoaded', () => {
    initHeroAnimation();
    initScrollAnimations();
    initSmoothScroll();
    initMobileNav();
  });
})();
```

### IntersectionObserver Strategy

- **Threshold**: 0.15 (trigger when 15% of section is visible)
- **One-shot**: Once a section becomes visible, it is unobserved (animation plays once)
- **Reduced motion**: If `prefers-reduced-motion: reduce` is active, skip observer entirely; CSS handles the fallback (elements stay visible without transition)

---

## Data Model

### Team Members Data

The team data is embedded directly in HTML (no JSON endpoint). Each team member maps to:

| Field | Value |
|-------|-------|
| name | Display name (e.g., "Guish (Guillermo Herrera)") |
| role | English role title |
| photo | Relative path to /Photos/{filename}.jpeg |

```
Team Members:
- { name: "Guish (Guillermo Herrera)", role: "Product Designer", photo: "Photos/Guish.jpeg" }
- { name: "Aidnes Sánchez", role: "QA / Estratega", photo: "Photos/Aidnes.jpeg" }
- { name: "Juan Hernández", role: "InfraSec / Compliance Advisor", photo: "Photos/Juan.jpeg" }
- { name: "BSc. Rizcalla Akel", role: "Biólogo, Data Analyst, Django Enthusiast", photo: "Photos/Rizcalla.jpeg" }
- { name: "Fares Akel", role: "Full-Stack Dev, Freeman on the land", photo: "Photos/Fares.jpeg" }
```

### Values Data

Six values rendered as cards:

```
Values: ["Talento", "Comunidad", "Trabajo", "Honestidad", "Compromiso", "Oportunidad"]
```

### How It Works Steps

Three-step flow:

```
1. Busca — Encuentra el talento que necesitas cerca de ti
2. Conecta — Comunícate directamente con el prestador de servicios
3. Contrata — Recibe el servicio, pa' hoy mismo
```

---

## Error Handling

- **Missing images**: All `<img>` elements have meaningful `alt` text so screen readers still convey information if image fails to load.
- **JavaScript disabled**: The page is fully readable without JS. Scroll animations default to visible via CSS `noscript` or by setting `.scroll-animate { opacity: 1; transform: none; }` as a `<noscript>` override.
- **Unsupported IntersectionObserver**: If `IntersectionObserver` is unavailable (very old browsers), all sections remain visible (no animation, but content accessible).

```javascript
// Graceful fallback
if (!('IntersectionObserver' in window)) {
  document.querySelectorAll('.scroll-animate').forEach((el) => {
    el.classList.add('visible');
  });
}
```

---

## Accessibility Considerations

- **Semantic elements**: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` with proper ARIA labels
- **Alt text**: Every image has descriptive alt text
- **Focus indicators**: Visible focus outlines using `:focus-visible` with brand colors
- **Keyboard navigation**: All links and buttons reachable via Tab, nav toggle operable with Enter/Space
- **Color contrast**: Primary text (#1F2937) on white (#FFFFFF) yields ~15:1 ratio; primary color (#A31D3F) on white yields ~6:1 ratio — both pass WCAG AA
- **Reduced motion**: Full support via media query
- **Skip link**: Hidden skip-to-content link at top of page for keyboard users

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Team Card Completeness

*For any* team member defined in the team data set (name, role, photo path), the rendered Team_Section SHALL contain a Team_Card displaying that member's photo with correct `src` attribute, their full name, and their role text.

**Validates: Requirements 6.2, 6.3, 6.4**

### Property 2: Scroll Animation Activation

*For any* element with the `scroll-animate` class, when the IntersectionObserver callback reports `isIntersecting: true` for that element, the element SHALL receive the `visible` class, triggering both fade-in (opacity 0→1) and slide-up (translateY 30px→0) transitions.

**Validates: Requirements 8.1, 8.2, 8.3**

### Property 3: Reduced Motion Respect

*For any* element with the `scroll-animate` class, when the user's system has `prefers-reduced-motion: reduce` active, that element SHALL have `opacity: 1`, `transform: none`, and `transition: none` — rendering all content immediately without animation.

**Validates: Requirements 8.4**

### Property 4: Responsive Single-Column Layout Below Breakpoint

*For any* multi-column section (Team_Section, Values_Section), when the viewport width is below 768px, the section's card container SHALL render in a single-column layout where each card occupies the full available width.

**Validates: Requirements 9.2**

### Property 5: Responsive Multi-Column Layout Above Breakpoint

*For any* multi-column section (Team_Section, Values_Section), when the viewport width is 768px or greater, the section's card container SHALL render in a multi-column grid with at least 2 columns.

**Validates: Requirements 9.3**

### Property 6: No Horizontal Overflow at Minimum Viewport

*For any* element in the page, when the viewport width is 320px, the element's rendered width SHALL not exceed the viewport width, ensuring no horizontal scrollbar appears.

**Validates: Requirements 9.4**

### Property 7: All Images Have Alt Text

*For any* `<img>` element in the document, the `alt` attribute SHALL exist and contain a non-empty string describing the image content.

**Validates: Requirements 10.2**

### Property 8: Color Contrast Compliance

*For any* text element in the document, the contrast ratio between its computed foreground color and its computed background color SHALL be at least 4.5:1 for normal text (below 18px or below 14px bold) and at least 3:1 for large text (18px+ or 14px+ bold).

**Validates: Requirements 10.3**

### Property 9: Keyboard Navigability

*For any* interactive element (links, buttons) in the document, the element SHALL be reachable via sequential Tab key presses and SHALL display a visible focus indicator (outline or equivalent) when focused.

**Validates: Requirements 10.4**

### Property 10: Heading Hierarchy Invariant

*For any* pair of consecutive headings (h1–h6) in document order, the second heading's numeric level SHALL NOT exceed the first heading's level by more than 1 (i.e., no skipped heading levels).

**Validates: Requirements 10.5**

### Property 11: Font Stack Consistency

*For any* text element in the document, the computed `font-family` SHALL include 'Segoe UI' as part of the defined brand font stack.

**Validates: Requirements 11.3**
