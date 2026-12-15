## Dev section (dev builds only)
The sidebar's Dev group (Release notes, Components) and the `/dev/*` routes exist only when
`DEV_SECTION` is on: `npm run dev`, or a build with `VITE_DEV_SECTION=true`. Code: `src/screens/dev/`.
- Never show dev content to annotators: every dev route and nav item checks `DEV_SECTION`.
  Product screens never import from `src/screens/dev/`; dev pages may import product code.
- Release notes come only from `CHANGELOG.md`. Every PR that changes what users see adds a line
  under `## Unreleased`. A release renames it `## <version> · <date>`, bumps `package.json` and tags `v<version>`.
- Components lists the local components (built here, not vendored from LightSpectrum), from
  `src/screens/dev/component-docs.tsx`. Adding a local component adds an entry; changing one updates
  its entry (file, states, instructions) in the same PR.
- Every state of a component gets fixed sample data (for example `focus-card-samples.ts`) and a live
  preview on its page. Screenshot each preview in light and dark before saying a change is done.
- Order for a component change: Paper first, then code, then the component's entry, then screenshots.

