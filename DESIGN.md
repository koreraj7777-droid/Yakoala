---
version: alpha
name: Yokoala Liquid Glass
description: >
  A "Liquid Glass" design system for a language-learning companion app.
  Deep nocturnal surfaces reduce eye strain; Eucalyptus Azure and
  Bioluminescent Cyan drive interactive energy; Amethyst provides ambient
  depth. All surfaces use translucent glass with heavy backdrop blur.

colors:
  surface: '#10131a'
  surface-dim: '#10131a'
  surface-bright: '#363940'
  surface-container-lowest: '#0b0e14'
  surface-container-low: '#191c22'
  surface-container: '#1d2026'
  surface-container-high: '#272a31'
  surface-container-highest: '#32353c'
  on-surface: '#e1e2eb'
  on-surface-variant: '#c0c7d5'
  inverse-surface: '#e1e2eb'
  inverse-on-surface: '#2e3037'
  outline: '#8a919e'
  outline-variant: '#404753'
  surface-tint: '#a6c8ff'
  primary: '#a6c8ff'
  on-primary: '#00315f'
  primary-container: '#3192fc'
  on-primary-container: '#002a53'
  inverse-primary: '#005fb0'
  secondary: '#47f0f6'
  on-secondary: '#003738'
  secondary-container: '#00d3d9'
  on-secondary-container: '#005659'
  tertiary: '#cabeff'
  on-tertiary: '#31009a'
  tertiary-container: '#947dff'
  on-tertiary-container: '#2a0088'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d5e3ff'
  primary-fixed-dim: '#a6c8ff'
  on-primary-fixed: '#001c3b'
  on-primary-fixed-variant: '#004786'
  secondary-fixed: '#54f8fe'
  secondary-fixed-dim: '#21dbe1'
  on-secondary-fixed: '#002021'
  on-secondary-fixed-variant: '#004f52'
  tertiary-fixed: '#e6deff'
  tertiary-fixed-dim: '#cabeff'
  on-tertiary-fixed: '#1c0062'
  on-tertiary-fixed-variant: '#4816cb'
  background: '#10131a'
  on-background: '#e1e2eb'
  surface-variant: '#32353c'
  brand-blue: '#2e90fa'

typography:
  headline-xl:
    fontFamily: Nunito Sans
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Nunito Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Nunito Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: Nunito Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Nunito Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Nunito Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Nunito Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  headline-xl-mobile:
    fontFamily: Nunito Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 38px
  headline-lg-mobile:
    fontFamily: Nunito Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 32px

rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px

spacing:
  base: 16px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin: 20px
---

## Brand & Style

The brand personality is centered on companionship and low-friction learning.
It aims to evoke a sense of calm focus, removing the "classroom anxiety" of
language learning through a warm, non-judgmental digital environment.

The visual style is **Liquid Glass**. This approach evolves traditional
glassmorphism by adding high-saturation background washes, intense backdrop
blurs (20px–40px), and a subtle "wet" specular glare on surfaces. The UI
feels like a collection of polished, translucent pebbles floating in a deep,
bioluminescent sea. Subtle 3D tilt and parallax effects give the interface a
physical, toy-like quality that encourages exploration without pressure.

## Colors

The palette is anchored in a deep, nocturnal base to reduce eye strain during
late-night study sessions.

- **Primary & Secondary:** Eucalyptus Azure (`#a6c8ff` / `#3192fc`) and
  Bioluminescent Cyan (`#47f0f6` / `#00d3d9`) drive the "active" energy of
  the system, used for interactive elements and progress tracking.
- **Atmospherics:** Amethyst (`#cabeff` / `#947dff`) is utilized sparingly as
  an ambient glow (rim lights and shadows) to provide depth.
- **Functional Accents:** Neon Mint (`#39FF14`), Crimson Flare (`#FF003D`),
  and Plasma Orange (`#FF8A00`) provide high-contrast feedback for success,
  errors, and daily streaks respectively.
- **Brand CTA:** `#2e90fa` is the primary CTA fill color.

All surfaces should utilize a low-opacity white tint (≈ 5–10%) over the
background to create the "glass" effect, allowing the background colors to
bleed through.

## Typography

This design system uses **Nunito Sans** for its inherently friendly and rounded
terminal characteristics, which mirrors the "soft" brand personality.

- **Headlines:** Use heavy weights (700–800) with tight letter spacing to
  create a friendly, impactful presence.
- **Body:** Standard weights are kept at 400 for maximum legibility against
  dark, glassy backgrounds.
- **Labels:** Use semi-bold (600–700) weights for clear metadata hierarchy.
- **Scale:** On mobile, the headline scale is compressed to ensure long-form
  language strings do not break the layout.

## Layout & Spacing

The system is built on a **16px baseline grid**, optimized for a mobile-first
experience.

- **Grid Model:** A fluid 4-column grid for mobile and 8-column for tablet.
- **Margins:** Standard side margins are set to 20px.
- **Spacing Philosophy:** Vertical rhythm is strictly enforced in multiples of
  8px. Use generous padding (24px+) within glass cards to emphasize the
  translucent depth and prevent content from feeling crowded against the
  rounded edges.

## Elevation & Depth

Depth is not communicated through traditional black shadows, but through
**Tonal Layers and Backdrop Blurs**.

- **Surfaces:** Use a `0.5px` inner stroke of Cloud White at 15% opacity to
  simulate a "glass edge" that catches the light.
- **Backdrop:** A `backdrop-filter: blur(24px–40px)` is applied to all
  container elements.
- **Glows:** Instead of drop shadows, higher-elevation elements (like CTA
  buttons) use an Amethyst (`#7C5CFF`) outer glow with 30% opacity and a
  20px spread.
- **3D Tilt:** Active cards should utilize a subtle perspective tilt (max 5°)
  to reinforce the "Liquid" physical metaphor.

## Shapes

The design system uses a **Rounded** shape language.

- **Standard Elements:** Buttons and input fields use a `0.5rem` radius.
- **Containers:** Content cards and modals use `rounded-lg` (1rem) or
  `rounded-xl` (1.5rem).
- **Pills:** Progress indicators and "streak" tags use a fully rounded/pill
  shape.

## Components

### Buttons
Primary CTAs are Brand Blue (`#2e90fa`) with a slight vertical gradient.
On hover or focus, they scale to 1.05× and gain a Bioluminescent Cyan outer
ring. A specular "glare" (a diagonal white gradient overlay at 10% opacity)
should be present on the top half of the button.

### Glass Panels (Cards)
Glassy containers with a `1px` stroke (white @ 10%). Background
`rgba(49, 146, 252, 0.05)` with `backdrop-filter: blur(24px)`. Inner stroke
`inset 0 0.5px 0 rgba(255, 255, 255, 0.15)`.

### Input Fields
Inputs are deep Charcoal with a Cyan focus ring. Placeholder text uses
on-surface-variant at 50% opacity. On active typing, the input container
should subtly glow with the Tertiary Amethyst color.

### Progress Bars
Progress is tracked using the Bioluminescent Cyan. For "perfect streaks,"
the progress bar should pulse with a Neon Mint glow.

### Chips & Tags
Small, pill-shaped glass elements. They utilize 1.1× scale focus when
selected, providing tactile, responsive feedback.

### Bottom Navigation
Glass-panel nav bar with `backdrop-filter: blur(24px)`,
`bg-surface-container/40`, rounded top corners. Active tab uses
`secondary-container/30` background with filled icon.

### Learning Path Nodes
- **Completed:** Cyan check icon, glass panel with `secondary-container/20`
- **Active:** Glowing star icon, scale 1.1×, pulsing glow shadow
- **Locked:** Dimmed lock icon, grayscale, 50% opacity

## Do's and Don'ts

### Do
- Use Nunito Sans for ALL text — no other typeface
- Use the glass panel effect on every card and container
- Use `backdrop-filter: blur(24px)` on floating/overlay elements
- Use `#2e90fa` for primary CTAs
- Use Cyan (`#47f0f6`) for secondary actions and progress indicators
- Apply gentle scale animations on press (0.95×) and hover/focus (1.05×)
- Keep ambient background blobs (blurred circles) for depth atmosphere

### Don't
- Don't use solid opaque backgrounds on cards — always translucent
- Don't use traditional drop shadows — use colored glows instead
- Don't introduce a second typeface
- Don't use weight 500 — the ladder is 400 / 600 / 700 / 800
- Don't remove the inner white stroke from glass panels
- Don't use bright white (`#ffffff`) for body text — use `on-surface` (#e1e2eb)
