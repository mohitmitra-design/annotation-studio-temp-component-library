/*
 * Dev section · Release notes: CHANGELOG.md, one section per version, newest first. The changelog is the only source:
 * edit CHANGELOG.md, never this page (AGENTS.md, "Dev section").
 *
 * Format read here: "## <version>" or "## <version> · <date>" headings ("Unreleased" for work not yet tagged), then "- " bullets;
 * an indented line continues the bullet above it.
 */
import changelog from "../../../CHANGELOG.md?raw"

import { Badge } from "@/components/ui/badge"

import { AppShell } from "../shell/AppShell"

interface Release {
  version: string
  date?: string
  items: string[]
}

function parseChangelog(md: string): Release[] {
  const releases: Release[] = []
  for (const line of md.split("\n")) {
    const heading = line.match(/^##\s+(.+?)\s*$/)
    if (heading) {
      const [version, date] = heading[1].split(/\s+·\s+/)
      releases.push({ version, date, items: [] })
      continue
    }
    const current = releases[releases.length - 1]
    if (!current) continue
    const bullet = line.match(/^-\s+(.*)$/)
    if (bullet) current.items.push(bullet[1])
    else if (/^\s+\S/.test(line) && current.items.length) current.items[current.items.length - 1] += ` ${line.trim()}`
  }
  return releases
}

const RELEASES = parseChangelog(changelog)

export function ReleaseNotesPage() {
  const latest = RELEASES.find((r) => r.version.toLowerCase() !== "unreleased")
  return (
    <AppShell title="Release notes">
      <main className="flex flex-col gap-gap-xl px-padding-xxl py-padding-xxl">
        <p className="lm-type-text-main text-muted-foreground">From CHANGELOG.md. Dev only: annotators never see this page.</p>
        {RELEASES.map((r) => {
          const unreleased = r.version.toLowerCase() === "unreleased"
          return (
            <section key={r.version} aria-labelledby={`release-${r.version}`} className="flex flex-col gap-gap-md border-t-sm border-border pt-padding-xl">
              <div className="flex flex-wrap items-center gap-spacing-sm">
                <h2 id={`release-${r.version}`} className="lm-type-h5 text-foreground">
                  {unreleased ? "Unreleased" : `v${r.version}`}
                </h2>
                {unreleased && <Badge variant="info">In progress</Badge>}
                {r === latest && <Badge variant="success">Latest</Badge>}
                {r.date && <span className="lm-type-text-small text-muted-foreground">{r.date}</span>}
              </div>
              <ul className="flex list-disc flex-col gap-spacing-xsm ps-padding-xl lm-type-text-main text-foreground">
                {r.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>
          )
        })}
      </main>
    </AppShell>
  )
}
