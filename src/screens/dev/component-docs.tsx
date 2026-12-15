/*
 * The Dev section's list of local components: components built in this app (not vendored from LightSpectrum), each with
 * its file, where it is used, its states, how to use and change it, and a live preview where one exists.
 * Add an entry when you add a local component; update it in the same PR that changes the component (AGENTS.md, "Dev section").
 */
import type { ReactNode } from "react"

import { FocusCard } from "@/screens/tasks/FocusCard"

import { FOCUS_CARD_STATES, SAMPLE_PERSON } from "./focus-card-samples"

/** Where the code lives, for the "Open on GitHub" link: the public temporary component library (Mohit, 15 Dec 2026), which keeps the app's paths. */
export const REPO_URL = "https://github.com/mohitmitra-design/annotation-studio-temp-component-library/blob/main/"

export interface ComponentDoc {
  id: string
  name: string
  /** repo-relative path of the main file */
  file: string
  usedIn: string
  summary: string
  /** the Paper artboard that is its visual spec */
  paper?: string
  states: { name: string; when: string }[]
  /** how to use it and how to change it, one step or rule per line */
  instructions: string[]
  /** live previews, one per state */
  previews?: { label: string; render: () => ReactNode }[]
}

export const COMPONENT_DOCS: ComponentDoc[] = [
  {
    id: "focus-card",
    name: "Focus card",
    file: "src/screens/tasks/FocusCard.tsx",
    usedIn: "Task List (Tasks page), for both roles",
    summary: "The person's own task they made a decision in last, with its verdict split and the next action. When that task is completed, it also recommends the next task to start.",
    paper: "https://app.paper.design/file/01M9G0XZGS94MVDN20EDPTDK81/Pa1/a5PA",
    states: [
      { name: "In progress", when: "The last task has events left. Name, \"TSP · Annotated today\" (with \" · Overdue\" when it is overdue), the verdict bar with the split and done / total, Continue." },
      { name: "Completed", when: "Every event in the last task is annotated (there is no sign-off). The same left side with \"Completed today\", and the recommended next task with a full-width Start task." },
      { name: "Never started", when: "Open tasks, but no decision in any yet. Only the recommended task: name, \"TSP · Due date · Overdue · N events left\", Start." },
      { name: "Hidden", when: "No open task; the last task is completed with nothing left to recommend; a manager holding no tasks of their own." },
    ],
    instructions: [
      "Render it as <FocusCard tasks={tasks} me={user.name} />. It works out its state from the tasks; don't pass a state.",
      "The recommended task is the most overdue open task, else the open task with the highest % done, then the fewest events left (recommendNext in src/lib/tasks.ts).",
      "Verdict colours come from VERDICTS in the same file (the 300 swatches); the Task List's Progress cell shares them. Each colour has its label, so colour is never the only signal.",
      "Change Paper first (the artboards \"Focus card · all states\", light and dark), then the code, then check every state below in light and dark.",
      "Record each design decision with its date in the comment at the top of FocusCard.tsx.",
    ],
    previews: FOCUS_CARD_STATES.map((s) => ({ label: s.label, render: () => <FocusCard tasks={s.tasks} me={SAMPLE_PERSON} /> })),
  },
]

export const getComponentDoc = (id: string) => COMPONENT_DOCS.find((d) => d.id === id)
