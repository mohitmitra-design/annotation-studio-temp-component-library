# Changelog

Newest first. One "## <version> · <date>" heading per release ("## Unreleased" for work not yet tagged), then one "- " line per change, in plain words. The Dev section's Release notes page shows this file.

## 0.3.3 · 16 Dec 2026
- Minor UI fix applied to focus card element

## 0.3.2 · 15 Dec 2026
- Sidebar from the LightSpectrum Storybook: open at 280px from 1440px, a 48px rail from 1280px that opens on hover, focus or Ctrl/Cmd B, and a sheet from the ☰ in the page bar below 1280px
- RideView favicon, version and release date in the sidebar's brand row
- RideView favicon in the browser tab
- Trips, DVR and Analytics are disabled rows tagged "Phase 2"
- Tasks no longer shows a count in the sidebar

## 0.3.1 · 15 Dec 2026
- No sign-off: a task is completed once every event is annotated, in the table, the task page and the focus card; the Sign off button is gone
- Recommended next task: most overdue first, then the highest % done, then the fewest events left
- Focus card in progress: "Overdue" after the annotated date when the task is overdue
- Incorrect uses danger red, matching the Events status colours (now in CLAUDE.md and AGENTS.md)

## 0.3.0 · 15 Dec 2026
- Task List redesign: table, filters and tabs; Schedules tab on the shared table
- Focus card at the top of the Task List: in progress, completed with a recommended next task, and never started
- A task with every event annotated counts as completed; there is no sign-off step yet
- Progress column: verdict bar with Correct / Incorrect / UTD / Flagged counts and done / total
- Due period filter: Due today, within 3 days, this week (default), next week, after next week; overdue tasks always show
- Reassign tasks from the batch bar, to annotators or annotation managers, with Undo
- Dev section in the sidebar (dev builds only): Release notes, and Components with a Focus card page showing its file, states, instructions and live previews; Open on GitHub links to the public temporary component library

## 0.2.0 · 9 Dec 2026
- Page Header from LightSpectrum (with Breadcrumb and Dropdown Menu) as every page's top bar; H6 title, account menu
- Shared empty state for Tasks, a missing task, Review and Access denied
- More filters: Device type and Camera placement; applied values stay inside More filters at every width
- Icon font re-subset to the icons the app uses

## 0.1.0 · 9 Dec 2026
- First tracked release: events page, tasks Sheet, app shell.
