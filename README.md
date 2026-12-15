# Annotation Studio · temporary component library

Source files for Annotation Studio's local components and its dev-only section, copied from the app at commit `cf48f86` (v0.3.1) (branch `chore/release-0.3.1`, PR #10, 15 Dec 2026). Temporary: it will be replaced when the app's own component setup is decided.

**Source only: this does not build or run on its own.** The files import parts of the app that are not here (see below). To see them working, run the Annotation Studio app with `npm run dev` and open the Dev group in the sidebar.

## What's here

| File | What it is |
|---|---|
| `src/screens/tasks/FocusCard.tsx` | Focus card: the top of the Task List. States: in progress (with " · Overdue" when overdue), completed (with the recommended next task), never started, hidden |
| `src/screens/dev/component-docs.tsx` | The list of local components: file, states, instructions, live previews |
| `src/screens/dev/focus-card-samples.ts` | Fixed sample tasks that put the Focus card in each state |
| `src/screens/dev/ComponentsPage.tsx` | Dev pages: the component list and one page per component |
| `src/screens/dev/ReleaseNotesPage.tsx` | Dev page: release notes read from `CHANGELOG.md` |
| `src/screens/dev/dev-flag.ts` | The switch: on in dev builds, or with `VITE_DEV_SECTION=true` |
| `CHANGELOG.md` | Release notes, newest first |
| `AGENTS-dev-section.md` | The rules AI agents follow for the dev section (from the app's AGENTS.md) |

## What the files import from the app (not included)

- `@/components/ui/button`, `@/components/ui/badge`: LightSpectrum components vendored into the app
- `@/lib/tasks` (task types and helpers such as `recommendNext`, `taskStatus`, `fmtDate`), `@/lib/events-store`, `@/lib/utils`
- `../shell/AppShell`, `../shell/EmptyState`, `./task-flow`: the app shell and the review hand-off
- LightSpectrum tokens and Tailwind v4 setup for the class names (`lm-type-*`, `gap-gap-*`, `bg-(--lm-swatch-*)`)
