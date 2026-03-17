# Changelog

## [Unreleased] - 2026-03-17

### Dark/Light Mode Sync with Docsbuilder

Synced corp-site's dark/light mode visual theme with `docs.relayhawk.com` (docsbuilder) so both properties share a consistent brand appearance.

#### ThemeToggle - pill-style toggle

**File:** `src/components/ThemeToggle.js`

Replaced the single rotating moon/sun icon button with a pill toggle that shows both icons side-by-side, matching the fumadocs `ThemeToggle` used in docsbuilder:

- Container: `inline-flex rounded-full border p-1` pill (same shape as docs)
- Each icon slot: `26x26px rounded-full p-1.5` (mirrors fumadocs `size-6.5 p-1.5`)
- Active icon: highlighted with `fd-accent` equivalent colors
  - Light mode active (sun): `bg-rh-neutral-200 (#F2F5F7)` + `color: rh-neutral-900 (#161A1D)`
  - Dark mode active (moon): `bg-rh-neutral-800 (#2B333B)` + `color: rh-neutral-100 (#FCFCFD)`
- Inactive icon: muted with `fd-muted-foreground`
  - Light: `#2B333B` (rh-neutral-800)
  - Dark: `#A3B4C3` (rh-neutral-400)
- Border: `#CFD9E3` light / `#576775` dark (exact docsbuilder `fd-border` values)
- Used inline `style` for active state to avoid Tailwind purging dynamically-composed class strings

#### globals.css - color palette sync

**File:** `src/styles/globals.css`

Aligned corp-site's CSS foundation with docsbuilder's CSS variable definitions:

| Token | Light | Dark |
|-------|-------|------|
| Background | `#FCFCFD` rh-neutral-100 | `#161A1D` rh-neutral-900 |
| Body text | `#2B333B` rh-neutral-800 | `#F2F5F7` rh-neutral-200 |
| h1 | `#062247` rh-blue-800 | `#71B5F4` rh-blue-300 |
| h2 | `#08355E` rh-blue-700 | `#429DF0` rh-blue-400 |
| h3 | `#576775` rh-neutral-700 | `#A3B4C3` rh-neutral-400 |
| p / li | `#2B333B` rh-neutral-800 | `#879AAB` rh-neutral-500 |

Previously corp-site had no light mode heading/text colors (inheriting browser defaults) and the dark mode body background only (no heading overrides).

#### navbar.js - adaptive logo

**File:** `src/components/navbar.js`

Logo now swaps between blue (light) and white (dark) variants automatically:

- Light mode: `logo-horizontal-blue.svg` (existing)
- Dark mode: `logo-horizontal-white.svg` (existing, previously unused in nav)
- Uses a `MutationObserver` on `document.documentElement` watching for `.dark` class changes so the logo updates instantly on toggle without a page reload

#### What was NOT changed

- FOUC prevention script in `_app.js` - already correct (only adds `.dark` if localStorage = `'dark'`, defaults to light)
- Navbar dark mode background `dark:bg-dark-2` - already correct
- Tailwind color palette - already contains full `rh-blue-*` and `rh-neutral-*` scales matching docsbuilder
