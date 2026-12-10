# www.sonny.dev

Personal portfolio and blog, built with Astro.

## Verify

- `pnpm check`.

## Changelog

- A change visitors notice adds a line in plain language under `## [Unreleased]` in `CHANGELOG.md`, in the same commit; refactors, tests and tooling add none. An empty section makes the Release workflow fail.

## Gotchas

- Astro: a conditional named-slot child (`{condition && <X slot="head" />}`) silently drops the other children of that slot. Wrap every head contribution of a page in a single `<Fragment slot="head">`, and check the output in `dist/` when touching `page_layout.astro` or `base_layout.astro`.

## Design decisions

- A redesign keeps the space theme: the starry background was never the problem, layout, type and components were. Non-space themes, a generic sci-fi HUD look and a serif plus mono editorial look were rejected.
- Favoured direction: "Atlas gravé", an engraved star atlas (Libre Baskerville titles, Libre Caslon text).
- The sky stays decorative and discreet (`src/scripts/space_background.ts`), with no motion linked to scrolling or navigation (rejected for accessibility).
- No thin high-contrast type (Bodoni was unreadable) and no italic body text.
