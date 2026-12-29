# Dashboard Bilingual Overlay (`en` / `zh-CN`)

This fork adds English / Simplified Chinese switching to the Searchkeep dashboard using a **non-invasive DOM overlay architecture** so syncing with `upstream/main` (`noobnooc/searchkeep`) stays nearly conflict-free.

## Architecture

All i18n code lives in an isolated directory: `packages/dashboard/src/i18n/`.

| File                                                | Responsibility                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/dashboard/src/i18n/state.svelte.ts`       | Reactive locale state (`'en' \| 'zh-CN'`), persisted to `localStorage` (`searchkeep.locale`), auto-detecting `zh*` browser locales on first visit, and syncing `document.documentElement.lang`.                                                                                                                                                                           |
| `packages/dashboard/src/i18n/dictionary.ts`         | Strict allowlist dictionary: exact phrase mappings, parameterized regex templates (counts, relative time, date ranges, sync progress), and value-level guards for numbers, URLs, domains, emails and technical acronyms.                                                                                                                                                  |
| `packages/dashboard/src/i18n/overlay.ts`            | `MutationObserver` + `WeakMap` original-text cache. Translates UI text nodes, `placeholder`, `title`, `aria-label` and `document.title` when `zh-CN` is active, and restores original English losslessly when switching back to `en`. Protects code blocks, inputs, `[data-no-i18n]`, and real business-data cells (search queries, URL paths, domains, emails, reviews). |
| `packages/dashboard/src/i18n/LanguageToggle.svelte` | `中 / EN` compact button (sidebar footer & mobile header) and `English / 简体中文` segmented control (Settings → Appearance), both bound to the same reactive state.                                                                                                                                                                                                      |
| `packages/dashboard/test/i18n.test.ts`              | Unit tests covering exact/pattern translations, data protection guards, and round-trip DOM restoration.                                                                                                                                                                                                                                                                   |

### Upstream touchpoints (3 files only)

Only three upstream files are touched (~14 added lines total):

1. `packages/dashboard/src/main.ts` — calls `startI18nOverlay()` after mounting `App`.
2. `packages/dashboard/src/components/Shell.svelte` — renders `<LanguageToggle />` next to the theme toggle.
3. `packages/dashboard/src/views/settings/AppearanceSection.svelte` — adds the **Language** row inside the Appearance card.

All other views, components, core packages, Worker code, MCP tools, sources and D1 migrations remain completely untouched.

## Syncing with `upstream/main`

```sh
git fetch upstream
git merge upstream/main   # or: git rebase upstream/main
```

Because upstream views and components are unmodified, merges should apply cleanly. If one of the three entry files has a minor conflict, keep the upstream layout and retain the `<LanguageToggle />` / `startI18nOverlay()` lines.

## Adding or Updating Translations

1. For static UI copy, add an entry to `EXACT_TRANSLATIONS` in `packages/dashboard/src/i18n/dictionary.ts`.
2. For dynamic strings containing counts, dates or domains, add a rule to `PATTERN_TRANSLATIONS` in `packages/dashboard/src/i18n/dictionary.ts`.
3. If an upstream view introduces a new table or element containing raw user data, add its selector or `aria-label` to the protection rules in `packages/dashboard/src/i18n/overlay.ts`.
4. Run `pnpm --filter @searchkeep/dashboard run test`, `pnpm typecheck`, `pnpm lint`, and `pnpm build` before pushing to `origin main`.
