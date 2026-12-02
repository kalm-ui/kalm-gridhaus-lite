# AGENTS.md — Gridhaus Foundry

- Astro 5, Tailwind CSS v4 and TypeScript. Routes include `/`, `/typefaces`, `/custom`, `/licensing`, `/about`.
- Edit `src/components/TypePlayground.astro`, `src/data/site.ts` and `src/styles/global.css`.
- **Homepage** — Full-width typographic specimen and Swiss-style directory. The opening palette uses #FFFFFF / #FAFAFA / #DC2626 for ground, surface and accent.
- **Typography** — Syne and Inter, with JetBrains Mono in the specimen.
- **Interaction** — Edit the live sample, switch the typeface preset, scale or reset it. Custom commissions can be previewed locally.
- Use `withBase(...)` for all mounted links and assets. Keep fonts and media local.
- Verify the root and mounted builds with `npm run build`. Exercise the primary interaction on desktop and mobile, including the reduced-motion behavior.
