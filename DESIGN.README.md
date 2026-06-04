# Apple Inspired Design System

Source: https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/apple

This is the **single source of truth** for all UI in this project. The full token
set, typography ladder, color roles, component specs, layout rules, elevation
system, shapes, do's/don'ts, and responsive behavior live in [DESIGN.md](./DESIGN.md).

## How to use

1. Before building or editing any UI, read `DESIGN.md`.
2. Use only the tokens and component grammars defined there — never inline hex,
   never a second accent color. Action Blue (`#0066cc`) is the only interactive color.
3. Map DESIGN.md tokens onto the app's `src/constants/theme.ts` (Colors, Fonts,
   Spacing) and `src/global.css` so the system is expressed in code, not duplicated.
4. Do not introduce any other design system. This one, nothing else.

Full previews, dark-mode examples, and downloads: https://getdesign.md/apple/design-md
