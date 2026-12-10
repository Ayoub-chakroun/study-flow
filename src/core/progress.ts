import { useSyncExternalStore } from 'react';

/**
 * Everything the app remembers about you, saved in this browser (localStorage).
 * One JSON object, so it is easy to export, back up or sync later.
 * Add a new field here when a feature needs to remember something new.
 */
export type Progress = {
  /** Flashcard memory state from the scheduler, by card key (see cardKey in srs.ts). Dates are ISO strings. */
  cards: Record<string, Record<string, unknown>>;
  /** Topics you have opened, with the first time you opened each one. */
  opened: Record<string, string>;
  /** Every answer you gave: card key, grade 1 to 4, time, and whether the card was new. */
  log: { k: string; g: number; t: string; n?: 1 }[];
  /** Quiz results by topic: best and last score, out of `of`, and when you last took it. */
  quiz: Record<string, { best: number; last: number; of: number; at: string }>;
};

const KEY = 'study-flow:progress:v1';
const MAX_LOG = 20000;
const empty: Progress = { cards: {}, opened: {}, log: [], quiz: {} };

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...empty, ...JSON.parse(raw) } : empty;
  } catch {
    return empty;
  }
}

let state = load();
const listeners = new Set<() => void>();

export const getProgress = () => state;

/** Changes your progress and saves it. `fn` returns the new value; never edit `p` in place. */
export function updateProgress(fn: (p: Progress) => Progress) {
  const next = fn(state);
  if (next.log.length > MAX_LOG) next.log = next.log.slice(-MAX_LOG);
  state = next;
  localStorage.setItem(KEY, JSON.stringify(state));
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  // Keep two open tabs in step.
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) { state = load(); l(); }
  };
  window.addEventListener('storage', onStorage);
  return () => { listeners.delete(l); window.removeEventListener('storage', onStorage); };
}

/** Re-renders the component whenever your progress changes. */
export const useProgress = () => useSyncExternalStore(subscribe, getProgress);

export function markOpened(topicId: string) {
  if (state.opened[topicId]) return;
  updateProgress((p) => ({ ...p, opened: { ...p.opened, [topicId]: new Date().toISOString() } }));
}

/** Today's date in your own time zone, as YYYY-MM-DD. */
export const localDay = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Saves the result of a topic's full quiz, keeping your best score. */
export function saveQuiz(topicId: string, right: number, of: number) {
  updateProgress((p) => {
    const old = p.quiz[topicId];
    const best = old && old.of === of ? Math.max(old.best, right) : right;
    return { ...p, quiz: { ...p.quiz, [topicId]: { best, last: right, of, at: new Date().toISOString() } } };
  });
}
