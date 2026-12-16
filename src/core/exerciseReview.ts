import { localDay } from './progress';

/** Exercises you marked as missed, saved in this browser, so they come back a few days later. */
const KEY = 'study-flow-exercise-review';
const DAYS = 3;
type Queue = Record<string, { roadmap: string; due: string }>;

const read = (): Queue => {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Queue; } catch { return {}; }
};
const write = (q: Queue) => localStorage.setItem(KEY, JSON.stringify(q));

export function markMissed(task: string, roadmap: string) {
  const d = new Date();
  d.setDate(d.getDate() + DAYS);
  write({ ...read(), [task]: { roadmap, due: localDay(d) } });
}

export function markGotIt(task: string) {
  const q = read();
  delete q[task];
  write(q);
}

export const isQueued = (task: string) => task in read();

export const dueExercises = () =>
  Object.entries(read()).filter(([, v]) => v.due <= localDay()).map(([task, v]) => ({ task, roadmap: v.roadmap }));
