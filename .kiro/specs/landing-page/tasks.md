# Implementation Plan: PaHoy Landing Page

## Overview

Build a single-page scrolling landing page for PaHoy using vanilla HTML, CSS, and JavaScript. The implementation follows a mobile-first approach with progressive enhancement: foundational HTML structure first, then CSS styling (extending the existing brand palette), then JavaScript interactivity (scroll animations, smooth scrolling, mobile navigation).

## Tasks

- [x] 1. Create the HTML document structure
  - [x] 1.1 Create index.html with semantic document shell and navigation
    - Create `index.html` with `<!DOCTYPE html>`, `<html lang="es">`, proper `<head>` (charset, viewport meta, title "PaHoy — El talento de tu comunidad", stylesheet link)
    - Add `<header>` with `<nav>` containing IconLogo, nav links (Qué es, Cómo funciona, Valores, Equipo, Únete), and hamburger toggle button with ARIA attributes
    - Add a skip-to-content link as the first element inside `<body>` for keyboard accessibility
    - Link `styles.css` and `main.js` (script at end of body)
    - _Requirements: 1.1, 1.2, 1.3, 10.1, 10.4, 10.5, 11.2_

  - [x] 1.2 Add Hero and About sections to index.html
    - Add `<section id="hero">` with BigLogo image (`Logos/BigLogo.png`, with alt text), h1 tagline "El talento de tu comunidad, pa' hoy mismo"
    - Add `<section id="about" class="about scroll-animate">` with h2 "Qué es PaHoy" and descriptive paragraph about connecting local talent with community
    - Ensure proper heading hierarchy (h1 in hero, h2 in about)
    - _Requirements: 2.1, 2.2, 2.4, 3.1, 3.2, 10.2, 10.5_

  - [x] 1.3 Add How It Works, Values, Team, and CTA sections to index.html
    - Add `<section id="how-it-works" class="how-it-works scroll-animate">` with h2 "Cómo funciona" and three step cards (Busca, Conecta, Contrata) with descriptions
    - Add `<section id="values" class="values scroll-animate">` with h2 "Nuestros Valores" and six value cards (Talento, Comunidad, Trabajo, Honestidad, Compromiso, Oportunidad)
    - Add `<section id="team" class="team scroll-animate">` with h2 "Equipo" and five team cards, each with photo from /Photos, name, and role text
    - Add `<section id="cta" class="cta scroll-animate">` with h2 CTA heading and primary action button
    - Add `<footer>` with IconLogo and copyright
    - All images must have descriptive alt text
    - _Requirements: 4.1, 4.2, 5.1, 5.2, 6.1, 6.2, 6.3, 6.4, 7.1, 7.2, 10.2, 11.4_

- [x] 2. Checkpoint - Verify HTML structure
  - Ensure all tests pass, ask the user if questions arise.

- [x] 3. Extend styles.css with layout and component styles
  - [x] 3.1 Add CSS custom properties, reset, and base layout styles
    - Add layout tokens (--max-width, --section-padding, --border-radius, --card-radius), animation tokens (--transition-base, --animation-duration), and spacing tokens to existing `:root` block
    - Add CSS reset/base styles (box-sizing, margin reset, font-family using var(--font-primary))
    - Add `.site-header` sticky positioning, `.nav` flex layout, `.nav__list` mobile hidden + `.nav__list.open` visible styles, `.nav__toggle` hamburger styles
    - Add desktop media query (768px+) for inline nav and hidden toggle
    - Add general section padding and max-width container pattern
    - _Requirements: 1.3, 9.1, 9.2, 11.1, 11.3_

  - [x] 3.2 Add Hero and About section styles
    - Style `.hero` section: centered content, BigLogo sizing, h1 typography with brand primary color accent, load animation keyframes (`.hero--loaded` fade/scale-in)
    - Style `.about` section with alternate background color (--color-bg-alt), readable paragraph width, proper spacing
    - _Requirements: 2.3, 2.4, 3.3, 9.2_

  - [x] 3.3 Add How It Works, Values, Team, CTA, and Footer styles
    - Style `.how-it-works` step cards with flex layout, step numbers using icons color (--color-icons), responsive stacking
    - Style `.value-card` with border (--color-border), grid layout (1 col mobile, 2 col tablet, 3 col desktop)
    - Style `.team-card` with photo circle crop (120px, border-radius 50%, object-fit cover), name/role typography, hover effect (translateY + box-shadow), grid layout responsive
    - Style `.cta` section with prominent heading, `.btn-primary` button using --color-primary, hover state with --color-primary-light, focus-visible outline
    - Style `.site-footer` with dark background, logo, and copyright text
    - _Requirements: 4.3, 5.3, 6.5, 7.2, 7.3, 9.3, 10.4, 11.1_

  - [x] 3.4 Add scroll animation CSS and responsive breakpoints
    - Add `.scroll-animate` base state (opacity: 0, translateY 30px, transition on opacity and transform)
    - Add `.scroll-animate.visible` revealed state (opacity: 1, translateY 0)
    - Add staggered `.scroll-child` transition delays for children
    - Add `@media (prefers-reduced-motion: reduce)` override: opacity 1, transform none, transition none
    - Add `<noscript>` fallback styles or `.no-js .scroll-animate` visible override
    - Add responsive breakpoints: 768px (tablet 2-col), 1024px (desktop 3-col, larger type), 1280px (max-width comfort)
    - Ensure no horizontal overflow at 320px viewport
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 9.1, 9.2, 9.3, 9.4_

- [~] 4. Checkpoint - Verify CSS renders correctly
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 5. Implement JavaScript interactivity
  - [-] 5.1 Create main.js with scroll animations and smooth scrolling
    - Create `main.js` as an IIFE with 'use strict'
    - Implement `initScrollAnimations()`: check `prefers-reduced-motion`, create IntersectionObserver (threshold 0.15), observe all `.scroll-animate` elements, add `visible` class on intersection, unobserve after trigger
    - Add graceful fallback if IntersectionObserver is unavailable (add `visible` to all elements)
    - Implement `initSmoothScroll()`: listen on `a[href^="#"]` clicks, prevent default, scrollIntoView with smooth behavior, close mobile nav after scroll
    - _Requirements: 1.4, 8.1, 8.2, 8.3, 8.4_

  - [~] 5.2 Add mobile navigation toggle and hero animation to main.js
    - Implement `initMobileNav()`: toggle `.open` class on `.nav__list`, update `aria-expanded` attribute on toggle button
    - Implement `closeMobileNav()`: helper to close nav and reset aria state
    - Implement `initHeroAnimation()`: add `.hero--loaded` class to hero element on DOMContentLoaded
    - Wire all init functions in a `DOMContentLoaded` event listener
    - _Requirements: 1.3, 2.3, 10.4_

- [~] 6. Final checkpoint - Ensure full integration
  - Ensure all tests pass, ask the user if questions arise.

- [ ]* 7. Write property-based tests
  - [ ]* 7.1 Write property test for Team Card Completeness
    - **Property 1: Team Card Completeness**
    - Verify all 5 team members render with correct photo src, name, and role
    - **Validates: Requirements 6.2, 6.3, 6.4**

  - [ ]* 7.2 Write property test for Scroll Animation Activation
    - **Property 2: Scroll Animation Activation**
    - Verify elements with `scroll-animate` class receive `visible` class when IntersectionObserver fires
    - **Validates: Requirements 8.1, 8.2, 8.3**

  - [ ]* 7.3 Write property test for Reduced Motion Respect
    - **Property 3: Reduced Motion Respect**
    - Verify scroll-animate elements have opacity 1, transform none, transition none when prefers-reduced-motion is active
    - **Validates: Requirements 8.4**

  - [ ]* 7.4 Write property test for Responsive Layout
    - **Property 4: Responsive Single-Column Layout Below Breakpoint**
    - **Property 5: Responsive Multi-Column Layout Above Breakpoint**
    - Verify single-column below 768px and multi-column at 768px+
    - **Validates: Requirements 9.2, 9.3**

  - [ ]* 7.5 Write property test for Accessibility invariants
    - **Property 7: All Images Have Alt Text**
    - **Property 9: Keyboard Navigability**
    - **Property 10: Heading Hierarchy Invariant**
    - Verify all img elements have non-empty alt, interactive elements are focusable, heading levels are sequential
    - **Validates: Requirements 10.2, 10.4, 10.5**

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- The existing `styles.css` already has brand palette variables — new styles extend, not replace
- All content is in Spanish except technical role titles in English
- Images are already present in /Logos and /Photos directories
- No build tools or bundlers needed — files are served directly

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2", "3.1"] },
    { "id": 2, "tasks": ["1.3", "3.2"] },
    { "id": 3, "tasks": ["3.3", "3.4"] },
    { "id": 4, "tasks": ["5.1"] },
    { "id": 5, "tasks": ["5.2"] },
    { "id": 6, "tasks": ["7.1", "7.2", "7.3", "7.4", "7.5"] }
  ]
}
```
