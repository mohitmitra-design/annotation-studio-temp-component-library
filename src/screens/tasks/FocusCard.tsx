/*
 * Focus card — the top of the Task List, for both roles (Task List PRD, 13 Dec 2026; Paper a8U and aTE).
 *
 * Shows the person's own task they made a decision in last:
 *  - in progress: name, "<TSP> · Annotated today" (+ " · Overdue" when it is; Mohit, 15 Dec), the verdict bar with the split and done / total under it, Continue;
 *  - completed (every event annotated: there is no sign-off; Mohit, 15 Dec):
 *    the same, with "Completed today", and the recommended next task (most overdue first, else the open task closest
 *    to done): its name, "Overdue · 15 events left", and a full-width Start task.
 *  - never started (open tasks, no decision in any yet): the recommended next task, "<TSP> · Due <date> · Overdue · 28 events left", Start.
 * Dividers between the parts, no eyebrow labels, overdue as text, not a badge (Paper, Mohit 15 Dec).
 * Hidden when the person has no open task, or their last task is completed and nothing is left to recommend
 * (Mohit, 13 Dec). A manager holding no tasks of their own sees no card.
 *
 * Why custom: no Card component is vendored yet (shadcn Card is the next adoption step). Token utilities only,
 * so it lifts into a Card later. The verdict bar matches the Events status colours (Mohit, 14 Dec): Correct green, Incorrect red,
 * UTD amber (danger red for Incorrect is Mohit's call, 15 Dec: it overrides "danger = severity only" for verdicts), filled with the 300 swatches in both modes (Mohit, 15 Dec, matching Paper); each has its label, so colour is
 * never the only signal. The swatches are used directly until LightSpectrum has a semantic token for chart fills.
 */
import { useNavigate } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { getEventsSnapshot } from "@/lib/events-store"
import { fmtDate, lastTouchedTask, recommendNext, taskStatus, TASKS_TODAY, type Task } from "@/lib/tasks"
import { cn } from "@/lib/utils"

import { startTaskReview } from "./task-flow"

/** Verdict order, labels and fills, shared with the Task List's Progress cell. */
export const VERDICTS = [
  { key: "correct", label: "Correct", fill: "bg-(--lm-swatch-success-300)" },
  { key: "incorrect", label: "Incorrect", fill: "bg-(--lm-swatch-danger-300)" },
  { key: "utd", label: "UTD", fill: "bg-(--lm-swatch-warning-300)" },
] as const

const day = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" })
/** "today" / "yesterday" / "21 Nov 2026" against the mock's today; no time of day (Paper, Mohit 15 Dec) */
function when(iso: string) {
  const d = day(iso)
  const yesterday = new Date(`${TASKS_TODAY}T00:00:00`)
  yesterday.setDate(yesterday.getDate() - 1)
  if (d === TASKS_TODAY) return "today"
  if (d === yesterday.toLocaleDateString("en-CA")) return "yesterday"
  return fmtDate(d)
}
const overdueText = (t: Task) => (taskStatus(t) === "overdue" ? "Overdue · " : "")
/** The title block, with a divider after it. */
const TITLE = "flex min-w-(--lm-size-14) flex-col justify-center gap-spacing-xsm self-stretch border-e-sm border-border pe-padding-xl"
/** The action, with a divider before it. */
const ACTION = "flex items-center self-stretch border-s-sm border-border ps-padding-xl"

/** The bar, then the split with done / total at the end of the line: the same for in progress and completed (Paper, Mohit 15 Dec). */
function VerdictSplit({ task }: { task: Task }) {
  const v = task.verdicts
  const pc = (n: number) => (task.total ? (n / task.total) * 100 : 0)
  return (
    <div className="flex min-w-(--lm-size-16) flex-1 flex-col justify-between gap-spacing-sm pt-padding-sm">
      <div className="flex h-spacing-sm overflow-hidden rounded-full bg-muted" role="img" aria-label={`Correct ${v.correct}, incorrect ${v.incorrect}, unable to determine ${v.utd}, of ${task.total} events`}>
        {/* a 1px gap in the page colour between segments, and before the grey track; none at the end of a full bar (Mohit, 15 Dec). The border classes sit outside cn, which drops border-e-sm next to a border colour */}
        {VERDICTS.filter((x) => v[x.key] > 0).map((x) => (
          <span key={x.key} className={`${cn("block h-full", task.done === task.total && "last:border-e-0", x.fill)} border-e-sm border-background`} style={{ width: `${pc(v[x.key])}%` }} />
        ))}
      </div>
      <div className="flex items-center justify-between gap-gap-lg">
      <ul className="flex flex-wrap items-center gap-x-gap-md gap-y-spacing-xsm lm-type-text-small text-muted-foreground">
        {VERDICTS.map((x) => (
          <li key={x.key} className="flex items-center gap-spacing-xsm whitespace-nowrap">
            <span className={cn("block size-spacing-sm rounded-xs", x.fill)} aria-hidden="true" />
            {x.label} <span className="lm-text-weight-emphasis tabular-nums text-foreground">{v[x.key]}</span>
          </li>
        ))}
        <li className="flex items-center gap-spacing-xsm whitespace-nowrap border-s-sm border-border ps-padding-md">
          <span className="lm-icon lm-icon--xs" aria-hidden="true">flag</span>
          Flagged <span className="lm-text-weight-emphasis tabular-nums text-foreground">{v.flagged}</span>
        </li>
      </ul>
      <span className="lm-type-text-small lm-text-weight-emphasis tabular-nums whitespace-nowrap text-foreground">
        {task.done} / {task.total}
      </span>
      </div>
    </div>
  )
}

const CARD = "flex flex-wrap items-center gap-x-gap-xl gap-y-gap-lg rounded-lg border-xsm border-border bg-background p-padding-xl"

/** The recommended task beside a completed one: name, then "Overdue · 15 events left" (Paper, Mohit 15 Dec). */
function NextTask({ task }: { task: Task }) {
  return (
    <div className="flex flex-col">
      <span className="lm-type-text-main lm-text-weight-emphasis text-foreground">{task.name}</span>
      <span className="lm-type-text-small text-muted-foreground">
        {overdueText(task)}
        {task.total - task.done} events left
      </span>
    </div>
  )
}

export function FocusCard({ tasks, me }: { tasks: Task[]; me: string }) {
  const navigate = useNavigate()
  const last = lastTouchedTask(tasks, me)
  // state is "done" once every event is annotated: there is no sign-off (Mohit, 15 Dec)
  const done = last?.state === "done"
  const next = !last || done ? recommendNext(tasks, me, last?.id) : undefined

  const start = (t: Task) => {
    startTaskReview(t, getEventsSnapshot())
    navigate("/review")
  }

  if (!last) {
    if (!next) return null
    return (
      <section aria-label="Recommended next task" className={CARD}>
        <div className="flex min-w-(--lm-size-14) flex-1 flex-col gap-spacing-xsm">
          <h2 className="lm-type-h5 text-foreground">{next.name}</h2>
          <span className="lm-type-text-small text-muted-foreground">
            {next.tsp} · Due {fmtDate(next.due)} · {overdueText(next)}
            {next.total - next.done} events left
          </span>
        </div>
        <div className={ACTION}>
          <Button leadingIcon="play_arrow" onClick={() => start(next)}>
            Start
          </Button>
        </div>
      </section>
    )
  }
  if (done && !next) return null

  return (
    <section aria-label={done ? "Last task completed" : "Continue where you left off"} className={CARD}>
      <div className={TITLE}>
        <h2 className="lm-type-h5 text-foreground">{last.name}</h2>
        <span className="lm-type-text-small text-muted-foreground">
          {last.tsp} · {done ? "Completed" : "Annotated"} {when(last.lastAnnotatedAt!)}
          {!done && taskStatus(last) === "overdue" && " · Overdue"}
        </span>
      </div>

      <VerdictSplit task={last} />

      {done ? (
        <div className="flex flex-col gap-spacing-sm self-stretch justify-center border-s-sm border-border ps-padding-xl">
          <NextTask task={next!} />
          <Button size="dense" leadingIcon="play_arrow" onClick={() => start(next!)}>
            Start task
          </Button>
        </div>
      ) : (
        <div className={ACTION}>
          <Button leadingIcon="play_arrow" onClick={() => start(last)}>
            Continue
          </Button>
        </div>
      )}
    </section>
  )
}
