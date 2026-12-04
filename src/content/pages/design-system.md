---
name: "Printing Hub — Design System"
description: "An Elegant Cream and Luxury Minimalist design system for a custom printing and packaging brand, pairing editorial Playfair Display typography with warm cream surfaces and restrained champagne gold accents."
---

## Overview

Printing Hub embodies an **Elegant Cream / Luxury Minimalist** aesthetic tailored for an international custom printing and packaging house. The interface feels like a tactile print lookbook: generous breathing room, crisp editorial serif headlines, warm parchment-cream grounds, and restrained champagne gold hardware.

- **Audience:** Brand founders, retail buyers, corporate event planners, and creative directors seeking bespoke apparel, packaging, and print collateral.
- **Emotional Response:** Calm confidence, tactile craftsmanship, and immediate clarity without visual noise or aggressive e-commerce clutter.
- **Theme Polarity:** Strictly light mode across all pages. Large dark or black section backgrounds are never used.

## Colors

The palette preserves the exact brand specification with a strict 60 / 20 / 10 / 7 / 3 visual balance:
- **60% Cream & White (`#F7F2E9`, `#FFFFFF`):** Primary page canvas and elevated product cards.
- **20% Warm Beige (`#E9DFD0`):** Editorial bands, process timelines, announcement/footer framing, and soft containers.
- **10% Dark Espresso (`#25211D`):** Primary typography, high-contrast ink, and refined editorial CTAs.
- **7% Champagne Gold (`#C6A76A`):** Primary CTA buttons, active borders, subtle icons, and fine decorative hairlines.
- **3% Taupe (`#A18B70`):** Secondary accents, subtle metadata, and inactive states.

```yaml
colors:
  surface: "#F7F2E9"
  on-surface: "#25211D"
  surface-container: "#FFFFFF"
  on-surface-container: "#25211D"
  surface-container-low: "#FAF6EE"
  surface-container-high: "#E9DFD0"
  on-surface-container-high: "#25211D"
  on-surface-variant: "#655D50"
  primary: "#C6A76A"
  on-primary: "#25211D"
  primary-emphasis: "#735B26"
  on-primary-emphasis: "#FFFFFF"
  secondary: "#A18B70"
  on-secondary: "#25211D"
  espresso: "#25211D"
  on-espresso: "#F7F2E9"
  outline: "#D0C5B5"
  outline-variant: "#E9DFD0"
  success: "#3F624D"
  on-success: "#FFFFFF"
  error: "#93000A"
  on-error: "#FFFFFF"
```

## Typography

Editorial **Playfair Display** headlines create a bespoke, atelier-grade voice, paired with **Inter** for clean, highly legible body copy, navigation, and medium-weight button labels. Every display and headline level above `32px` includes a `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Playfair Display"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 52px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Playfair Display"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.8px
```

## Layout & Spacing

Desktop-first **Fixed-Max-Width Grid** (`max-w-7xl`, `1280px`) with generous horizontal breathing room (`24px` mobile, `48px` desktop) and a strict `8px` spacing scale. Sections alternate rhythmically between Cream (`#F7F2E9`), White (`#FFFFFF`), and Warm Beige (`#E9DFD0`) bands.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** and **hairline warm borders (`outline`)** rather than heavy drop shadows. Interactive cards lift gently on hover with a soft, warm-tinted ambient shadow (`0 12px 32px -12px rgba(37, 33, 29, 0.08)`). Sticky headers use solid `#FFFFFF` or `#FAF6EE` with a `1px` bottom border (`outline-variant`), avoiding heavy glassmorphism blurs.

## Shapes

Refined, architectural corners: crisp enough to feel like fine paper stock and packaging boxes, softened slightly for warmth.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Subtle, unhurried transitions only: gentle fade-ups on scroll, smooth `1.03x` image zoom inside `overflow-hidden` frames on hover, and crisp `180ms` color/border shifts on buttons. Heavy parallax or decorative looping animations are avoided.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  card-lift:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  image-zoom:
    duration: 500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Polished, tactile, and assured — like a senior print specialist guiding a brand director.
- **Capitalisation:** Title Case for display headings, navigation, and primary buttons; Sentence case for descriptions and FAQs.
- **Do's and Don'ts:**
  - **Do:** Use generous whitespace, realistic print/packaging photography, and restrained gold accents.
  - **Do:** Mark sample reviews clearly as placeholders and avoid invented customer counts or certifications.
  - **Don't:** Use dark themes, black section backgrounds, neon accents, or excessive gold fills.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
