/*
 * Dev section · Components: the local components (built in this app, not vendored from LightSpectrum), each linking to a page
 * with its instructions, its file and live previews of its states. The list comes from component-docs.tsx.
 */
import type { ReactNode } from "react"
import { Link, useParams } from "react-router-dom"

import { AppShell } from "../shell/AppShell"
import { EmptyState } from "../shell/EmptyState"

import { COMPONENT_DOCS, getComponentDoc, REPO_URL } from "./component-docs"

const LINK = "lm-type-text-main text-foreground underline underline-offset-4 outline-none hover:text-muted-foreground focus-visible:ring-md focus-visible:ring-ring rounded-xs"

export function ComponentsPage() {
  return (
    <AppShell title="Components">
      <main className="flex flex-col gap-gap-lg px-padding-xxl py-padding-xxl">
        <p className="lm-type-text-main text-muted-foreground">Components built in this app. Vendored LightSpectrum components are listed in src/components/README.md. Dev only.</p>
        <ul className="flex flex-col rounded-lg border-sm border-border">
          {COMPONENT_DOCS.map((d) => (
            <li key={d.id} className="flex flex-wrap items-center justify-between gap-gap-lg border-b-sm border-border p-padding-xl last:border-b-0">
              <div className="flex min-w-(--lm-size-16) flex-1 flex-col gap-spacing-xsm">
                <Link to={`/dev/components/${d.id}`} className={`${LINK} lm-text-weight-emphasis`}>
                  {d.name}
                </Link>
                <span className="lm-type-text-small text-muted-foreground">{d.summary}</span>
              </div>
              <span className="lm-type-code text-muted-foreground">{d.file}</span>
            </li>
          ))}
        </ul>
      </main>
    </AppShell>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-gap-md">
      <h2 className="lm-type-h6 text-foreground">{title}</h2>
      {children}
    </section>
  )
}

export function ComponentDocPage() {
  const { componentId = "" } = useParams()
  const doc = getComponentDoc(componentId)
  const path = [{ label: "Components", href: "/dev/components" }]
  if (!doc) {
    return (
      <AppShell title="Component not found" path={path} breadcrumb>
        <main className="flex flex-1 flex-col px-padding-xxl py-padding-xxl">
          <EmptyState title="No component with this name" description="It may have been renamed. Pick one from the list." action={<Link to="/dev/components" className={LINK}>All components</Link>} />
        </main>
      </AppShell>
    )
  }
  return (
    <AppShell title={doc.name} path={path} breadcrumb>
      <main className="flex flex-col gap-gap-xl px-padding-xxl py-padding-xxl">
        <p className="lm-type-text-main text-foreground">{doc.summary}</p>

        <Section title="File">
          <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-gap-xl gap-y-spacing-sm lm-type-text-main">
            <dt className="text-muted-foreground">Code</dt>
            <dd className="flex flex-wrap items-center gap-gap-md">
              <span className="lm-type-code text-foreground">{doc.file}</span>
              <a href={REPO_URL + doc.file} target="_blank" rel="noreferrer" className={LINK}>
                Open on GitHub
              </a>
            </dd>
            <dt className="text-muted-foreground">Used in</dt>
            <dd className="text-foreground">{doc.usedIn}</dd>
            {doc.paper && (
              <>
                <dt className="text-muted-foreground">Design</dt>
                <dd>
                  <a href={doc.paper} target="_blank" rel="noreferrer" className={LINK}>
                    Open in Paper
                  </a>
                </dd>
              </>
            )}
          </dl>
        </Section>

        <Section title="States">
          <ul className="flex flex-col rounded-lg border-sm border-border">
            {doc.states.map((s) => (
              <li key={s.name} className="flex flex-col gap-spacing-xsm border-b-sm border-border p-padding-lg last:border-b-0">
                <span className="lm-type-text-main lm-text-weight-emphasis text-foreground">{s.name}</span>
                <span className="lm-type-text-small text-muted-foreground">{s.when}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="How to use and change it">
          <ol className="flex list-decimal flex-col gap-spacing-xsm ps-padding-xl lm-type-text-main text-foreground">
            {doc.instructions.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ol>
        </Section>

        {doc.previews && (
          <Section title="Live previews">
            <p className="lm-type-text-small text-muted-foreground">Rendered from fixed sample data. Switch Light / Dark in the account menu to check both modes. The buttons work.</p>
            {doc.previews.map((p) => (
              <div key={p.label} className="flex flex-col gap-spacing-sm">
                <span className="lm-type-text-small lm-text-weight-emphasis text-muted-foreground">{p.label}</span>
                {p.render()}
              </div>
            ))}
          </Section>
        )}
      </main>
    </AppShell>
  )
}
