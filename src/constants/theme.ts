/**
 * Yokoala Design System — "Liquid Glass" Theme
 * Extracted from Stitch project "Yokoala Design System"
 *
 * Brand personality: companionship & low-friction learning.
 * Visual style: Liquid Glass — high-saturation washes, intense
 * backdrop blurs, specular glare on translucent surfaces.
 */

// ─── Colors ───────────────────────────────────────────────
export const Colors = {
  // Surface system (dark nocturnal base)
  surface: '#10131a',
  surfaceDim: '#10131a',
  surfaceBright: '#363940',
  surfaceContainerLowest: '#0b0e14',
  surfaceContainerLow: '#191c22',
  surfaceContainer: '#1d2026',
  surfaceContainerHigh: '#272a31',
  surfaceContainerHighest: '#32353c',
  surfaceVariant: '#32353c',
  surfaceTint: '#a6c8ff',

  // On-surface text
  onSurface: '#e1e2eb',
  onSurfaceVariant: '#c0c7d5',
  inverseSurface: '#e1e2eb',
  inverseOnSurface: '#2e3037',

  // Outlines
  outline: '#8a919e',
  outlineVariant: '#404753',

  // Background
  background: '#10131a',
  onBackground: '#e1e2eb',

  // Primary — Eucalyptus Azure
  primary: '#a6c8ff',
  primaryContainer: '#3192fc',
  onPrimary: '#00315f',
  onPrimaryContainer: '#002a53',
  inversePrimary: '#005fb0',
  primaryFixed: '#d5e3ff',
  primaryFixedDim: '#a6c8ff',
  onPrimaryFixed: '#001c3b',
  onPrimaryFixedVariant: '#004786',

  // Secondary — Bioluminescent Cyan
  secondary: '#47f0f6',
  secondaryContainer: '#00d3d9',
  onSecondary: '#003738',
  onSecondaryContainer: '#005659',
  secondaryFixed: '#54f8fe',
  secondaryFixedDim: '#21dbe1',
  onSecondaryFixed: '#002021',
  onSecondaryFixedVariant: '#004f52',

  // Tertiary — Amethyst
  tertiary: '#cabeff',
  tertiaryContainer: '#947dff',
  onTertiary: '#31009a',
  onTertiaryContainer: '#2a0088',
  tertiaryFixed: '#e6deff',
  tertiaryFixedDim: '#cabeff',
  onTertiaryFixed: '#1c0062',
  onTertiaryFixedVariant: '#4816cb',

  // Error
  error: '#ffb4ab',
  errorContainer: '#93000a',
  onError: '#690005',
  onErrorContainer: '#ffdad6',

  // Brand accent (primary CTA fill)
  brandBlue: '#2e90fa',

  // Functional accents
  neonMint: '#39FF14',
  crimsonFlare: '#FF003D',
  plasmaOrange: '#FF8A00',

  // White variants for glass overlays
  white: '#ffffff',
  white5: 'rgba(255, 255, 255, 0.05)',
  white10: 'rgba(255, 255, 255, 0.10)',
  white15: 'rgba(255, 255, 255, 0.15)',
  white60: 'rgba(255, 255, 255, 0.60)',
  white80: 'rgba(255, 255, 255, 0.80)',

  // Transparent
  transparent: 'transparent',
} as const;

// ─── Typography ───────────────────────────────────────────
export const FontFamily = {
  heading: 'NunitoSans_800ExtraBold',
  headingBold: 'NunitoSans_700Bold',
  body: 'NunitoSans_400Regular',
  label: 'NunitoSans_700Bold',
  labelSm: 'NunitoSans_600SemiBold',
} as const;

export const Typography = {
  headlineXl: {
    fontFamily: FontFamily.heading,
    fontSize: 40,
    lineHeight: 48,
    letterSpacing: -0.02 * 40, // -0.02em
  },
  headlineXlMobile: {
    fontFamily: FontFamily.heading,
    fontSize: 32,
    lineHeight: 38,
  },
  headlineLg: {
    fontFamily: FontFamily.headingBold,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.01 * 32,
  },
  headlineLgMobile: {
    fontFamily: FontFamily.headingBold,
    fontSize: 26,
    lineHeight: 32,
  },
  headlineMd: {
    fontFamily: FontFamily.headingBold,
    fontSize: 24,
    lineHeight: 32,
  },
  bodyLg: {
    fontFamily: FontFamily.body,
    fontSize: 18,
    lineHeight: 28,
  },
  bodyMd: {
    fontFamily: FontFamily.body,
    fontSize: 16,
    lineHeight: 24,
  },
  labelLg: {
    fontFamily: FontFamily.label,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.02 * 14,
  },
  labelSm: {
    fontFamily: FontFamily.labelSm,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.05 * 12,
  },
} as const;

// ─── Spacing ──────────────────────────────────────────────
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  base: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  gutter: 16,
  margin: 20,
} as const;

// ─── Radii ────────────────────────────────────────────────
export const Radii = {
  sm: 4,   // 0.25rem
  md: 8,   // 0.5rem
  lg: 12,  // 0.75rem
  xl: 16,  // 1rem
  xxl: 24, // 1.5rem
  full: 9999,
} as const;

// ─── Glass Effects ────────────────────────────────────────
export const GlassEffects = {
  /** Standard glass panel */
  panel: {
    backgroundColor: 'rgba(49, 146, 252, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
  },
  /** Elevated glass panel (modals, popovers) */
  elevated: {
    backgroundColor: 'rgba(49, 146, 252, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  /** Bottom nav / action bar */
  nav: {
    backgroundColor: 'rgba(16, 19, 26, 0.40)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
  },
  /** Active element glow colors */
  glowPrimary: 'rgba(49, 146, 252, 0.30)',
  glowSecondary: 'rgba(71, 240, 246, 0.40)',
  glowTertiary: 'rgba(148, 125, 255, 0.30)',
  glowBrand: 'rgba(46, 144, 250, 0.30)',
} as const;

// ─── Shadows ──────────────────────────────────────────────
export const Shadows = {
  sm: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  md: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 8,
  },
  glow: (color: string, spread = 20) => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: spread,
    elevation: 6,
  }),
} as const;

// ─── Animation ────────────────────────────────────────────
export const Animation = {
  /** Standard ease for UI transitions */
  spring: { damping: 15, stiffness: 120, mass: 1 },
  /** Gentle float (idle mascot) */
  gentleBounce: { damping: 8, stiffness: 40, mass: 1.2 },
  /** Button press scale */
  pressScale: 0.95,
  /** Focus hover scale */
  hoverScale: 1.05,
  /** Active node scale */
  activeNodeScale: 1.1,
} as const;
