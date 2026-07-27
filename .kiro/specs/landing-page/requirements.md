# Requirements Document

## Introduction

PaHoy Landing Page is a single-page scrolling website built with vanilla HTML, CSS, and JavaScript that introduces PaHoy — a platform connecting local talent with community members who need services. The landing page communicates the brand identity, explains the product, showcases the team, and drives visitors toward a call-to-action. Content is in Spanish with technical roles in English. The page must be responsive (mobile-first), accessible, and use the established brand color palette.

## Glossary

- **Landing_Page**: The single-page scrolling website for PaHoy built with vanilla HTML, CSS, and JS
- **Hero_Section**: The first visible section containing the brand tagline and BigLogo
- **About_Section**: The "Qué es PaHoy" section describing what the platform does
- **HowItWorks_Section**: The "Cómo funciona" section explaining the product flow
- **Values_Section**: The section displaying PaHoy's six core values
- **Team_Section**: The "Equipo" section displaying team member photos, names, and roles
- **CTA_Section**: The final call-to-action section encouraging user engagement
- **Brand_Palette**: The defined color set including Primary (#A31D3F), Border/accent (#DECBA0), Icons (#99826E), BG alt (#FDF9F4), BG (#FFFFFF), Text (#1F2937)
- **Scroll_Animation**: CSS or JS-based animations triggered when elements enter the viewport
- **Team_Card**: A visual component displaying a team member's photo, name, and role

## Requirements

### Requirement 1: Page Structure and Navigation

**User Story:** As a visitor, I want to scroll through clearly defined sections, so that I can understand what PaHoy offers in a logical flow.

#### Acceptance Criteria

1. THE Landing_Page SHALL render as a single HTML document with vertically stacked sections in this order: Hero_Section, About_Section, HowItWorks_Section, Values_Section, Team_Section, CTA_Section.
2. THE Landing_Page SHALL be built exclusively with vanilla HTML, CSS, and JavaScript without external frameworks or libraries.
3. THE Landing_Page SHALL include a navigation element with anchor links to each section of the page.
4. WHEN a visitor clicks a navigation link, THE Landing_Page SHALL scroll smoothly to the corresponding section.

### Requirement 2: Hero Section

**User Story:** As a visitor, I want to see the brand identity immediately upon landing, so that I understand what PaHoy is about.

#### Acceptance Criteria

1. THE Hero_Section SHALL display the BigLogo image from the /Logos/BigLogo.png path.
2. THE Hero_Section SHALL display the tagline "El talento de tu comunidad, pa' hoy mismo" as a visible heading.
3. THE Hero_Section SHALL include a dynamic visual animation that activates on page load.
4. THE Hero_Section SHALL use the Brand_Palette primary color (#A31D3F) for accent elements.

### Requirement 3: About Section (Qué es PaHoy)

**User Story:** As a visitor, I want to understand what PaHoy is, so that I can decide if it is relevant to me.

#### Acceptance Criteria

1. THE About_Section SHALL display a heading with the text "Qué es PaHoy" or equivalent Spanish phrasing.
2. THE About_Section SHALL describe PaHoy as a platform that connects local talent with community members who need services.
3. THE About_Section SHALL use the alternate background color (#FDF9F4) to visually distinguish the section from adjacent sections.

### Requirement 4: How It Works Section (Cómo funciona)

**User Story:** As a visitor, I want to understand how PaHoy works, so that I can envision using the platform.

#### Acceptance Criteria

1. THE HowItWorks_Section SHALL display a heading with the text "Cómo funciona" or equivalent Spanish phrasing.
2. THE HowItWorks_Section SHALL present the platform workflow as a sequence of distinct steps.
3. THE HowItWorks_Section SHALL use the icons color (#99826E) for step indicator elements.

### Requirement 5: Values Section

**User Story:** As a visitor, I want to see the values behind PaHoy, so that I understand the platform's mission and culture.

#### Acceptance Criteria

1. THE Values_Section SHALL display a heading identifying the section as values-related content.
2. THE Values_Section SHALL display all six values: Talento, Comunidad, Trabajo, Honestidad, Compromiso, Oportunidad.
3. THE Values_Section SHALL present each value as a distinct visual element with the border/accent color (#DECBA0) for decorative accents.

### Requirement 6: Team Section (Equipo)

**User Story:** As a visitor, I want to see the people behind PaHoy, so that I feel trust and connection with the team.

#### Acceptance Criteria

1. THE Team_Section SHALL display a heading with the text "Equipo" or equivalent Spanish phrasing.
2. THE Team_Section SHALL display a Team_Card for each of the five team members: Guish (Guillermo Herrera), Aidnes Sánchez, Juan Hernández, BSc. Rizcalla Akel, Fares Akel.
3. THE Team_Section SHALL display each team member's photo from the /Photos directory (Guish.jpeg, Aidnes.jpeg, Juan.jpeg, Rizcalla.jpeg, Fares.jpeg).
4. THE Team_Section SHALL display each team member's name and role: Guish — Product Designer, Aidnes Sánchez — QA / Estratega, Juan Hernández — InfraSec / Compliance Advisor, BSc. Rizcalla Akel — Biólogo, Data Analyst, Django Enthusiast, Fares Akel — Full-Stack Dev, Freeman on the land.
5. WHEN a visitor hovers over a Team_Card, THE Team_Card SHALL display a visual hover effect using CSS transitions.

### Requirement 7: Call-to-Action Section

**User Story:** As a visitor, I want a clear final call-to-action, so that I know how to take the next step with PaHoy.

#### Acceptance Criteria

1. THE CTA_Section SHALL display a prominent heading encouraging visitor engagement.
2. THE CTA_Section SHALL include a primary action button styled with the primary color (#A31D3F).
3. WHEN a visitor hovers over the CTA button, THE CTA_Section SHALL display a hover state using the primary-light color (#C4294F).

### Requirement 8: Scroll Animations

**User Story:** As a visitor, I want subtle animations as I scroll, so that the page feels polished and engaging.

#### Acceptance Criteria

1. WHEN a section enters the viewport during scroll, THE Landing_Page SHALL trigger a fade-in animation on that section's content.
2. WHEN a section enters the viewport during scroll, THE Landing_Page SHALL trigger a slide-up animation on that section's content elements.
3. THE Landing_Page SHALL implement Scroll_Animations using CSS transitions triggered by JavaScript viewport detection.
4. THE Landing_Page SHALL respect the user's prefers-reduced-motion preference by disabling Scroll_Animations when the preference is set.

### Requirement 9: Responsive Design

**User Story:** As a mobile user, I want the landing page to adapt to my screen size, so that I can read and navigate comfortably on any device.

#### Acceptance Criteria

1. THE Landing_Page SHALL use a mobile-first approach with CSS media queries for larger breakpoints.
2. WHILE the viewport width is below 768px, THE Landing_Page SHALL stack content in a single column layout.
3. WHILE the viewport width is 768px or greater, THE Landing_Page SHALL display multi-column layouts for the Team_Section and Values_Section.
4. THE Landing_Page SHALL ensure all text remains readable without horizontal scrolling on viewports 320px wide or greater.

### Requirement 10: Accessibility

**User Story:** As a user with assistive technology, I want the page to be accessible, so that I can consume the content without barriers.

#### Acceptance Criteria

1. THE Landing_Page SHALL use semantic HTML elements (header, nav, main, section, footer) to define the document structure.
2. THE Landing_Page SHALL provide alt text for all images including logos and team photos.
3. THE Landing_Page SHALL ensure a minimum color contrast ratio of 4.5:1 for normal text and 3:1 for large text as defined by WCAG 2.1 Level AA.
4. THE Landing_Page SHALL make all interactive elements (links, buttons) keyboard-navigable with visible focus indicators.
5. THE Landing_Page SHALL use appropriate heading hierarchy (h1 through h6) without skipping levels.

### Requirement 11: Brand Consistency

**User Story:** As the PaHoy team, I want the landing page to follow our brand guidelines, so that it reinforces our visual identity.

#### Acceptance Criteria

1. THE Landing_Page SHALL use the Brand_Palette colors defined in the CSS custom properties from styles.css.
2. THE Landing_Page SHALL display the IconLogo from /Logos/IconLogo.png in the navigation or footer area.
3. THE Landing_Page SHALL use the font stack defined in the Brand_Palette (Segoe UI, system-ui, sans-serif) for all text content.
4. THE Landing_Page SHALL present all user-facing content in Spanish, with the exception of technical role titles in the Team_Section which remain in English.
