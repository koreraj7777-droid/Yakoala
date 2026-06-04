# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v56.0.0/ before writing any code.

# UI / Design System — MANDATORY

For **all** UI work (building, editing, styling any screen or component), the
**only** design reference is [`DESIGN.md`](./DESIGN.md) — the **Yokoala Liquid Glass**
design system extracted from the Stitch project "Yokoala Design System".

- Read `DESIGN.md` before writing or changing any UI.
- Use only its tokens, typography ladder (Nunito Sans), colors, component
  specs, spacing, radii, and rules.
- Primary CTA fill: Brand Blue `#2e90fa`. Interactive elements: Primary
  `#a6c8ff`. Progress/secondary: Cyan `#47f0f6`. Atmosphere: Amethyst `#cabeff`.
- Map its tokens onto `src/constants/theme.ts` — do not hardcode hex or
  invent values.
- **Glass panels** must use `backdrop-filter: blur(24px)`, white inner stroke
  at 15% opacity, and translucent backgrounds.
- Do **not** use any other design system or visual style. This one, nothing else.
