/*
 * Sample tasks that put the Focus card in each of its states, for its page in the Dev section. Fixed data, not the mock
 * store, so every state shows whatever the store holds. "Today" is the mock's TASKS_TODAY (Mon 23 Nov 2026).
 */
import type { Task } from "@/lib/tasks"

export const SAMPLE_PERSON = "Sample Annotator"

const base: Omit<Task, "id" | "name" | "tsp" | "due" | "total" | "done" | "state" | "verdicts" | "lastAnnotatedAt"> = {
  desc: "",
  conds: [],
  assigned: SAMPLE_PERSON,
  by: "Kavya Rao",
  seq: false,
  schedId: null,
  schedName: "",
}

const inProgress: Task = {
  ...base,
  id: "sample-in-progress",
  name: "High-severity edge · wk 47",
  tsp: "Samsara",
  due: "2026-11-30",
  total: 200,
  done: 146,
  state: "active",
  verdicts: { correct: 112, incorrect: 24, utd: 10, flagged: 5 },
  lastAnnotatedAt: "2026-11-23T10:42:00+05:30",
}

const completed: Task = {
  ...base,
  id: "sample-completed",
  name: "Samsara distracted · wk of 9 Nov",
  tsp: "Samsara",
  due: "2026-11-16",
  total: 300,
  done: 300,
  state: "done",
  verdicts: { correct: 231, incorrect: 48, utd: 21, flagged: 7 },
  lastAnnotatedAt: "2026-11-23T18:20:00+05:30",
}

/** Overdue (due before today) and open, so it is the recommended next task. */
const overdueOpen: Task = {
  ...base,
  id: "sample-overdue",
  name: "Cloud harsh-brake backlog",
  tsp: "Geotab",
  due: "2026-11-19",
  total: 30,
  done: 15,
  state: "active",
  verdicts: { correct: 11, incorrect: 3, utd: 1, flagged: 0 },
  lastAnnotatedAt: null,
}

/** In progress and past its due date: the meta line ends "· Overdue". */
const inProgressOverdue: Task = { ...inProgress, id: "sample-in-progress-overdue", due: "2026-11-20" }

const neverStarted: Task = { ...overdueOpen, id: "sample-never-started", name: "Lane-departure spot check", done: 0, total: 28, verdicts: { correct: 0, incorrect: 0, utd: 0, flagged: 0 } }

export const FOCUS_CARD_STATES: { id: string; label: string; when: string; tasks: Task[] }[] = [
  { id: "in-progress", label: "In progress", when: "The last task has events left.", tasks: [inProgress] },
  { id: "in-progress-overdue", label: "In progress, overdue", when: "The last task has events left and is past its due date.", tasks: [inProgressOverdue] },
  { id: "completed", label: "Completed", when: "Every event in the last task is annotated; an open task is left to recommend.", tasks: [completed, overdueOpen] },
  { id: "never-started", label: "Never started", when: "Open tasks, but no decision in any of them yet.", tasks: [neverStarted] },
]
