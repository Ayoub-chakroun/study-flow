import { useSyncExternalStore } from 'react';

/**
 * Everything the app remembers about you, saved in this browser (localStorage).
 * One JSON object, so it is easy to export, back up or sync later.
 * Add a new field here when a feature needs to remember something new.
 */
export type Progress = {
  /** Flashcard memory state from the scheduler, by card key (see cardKey in srs.ts). Dates are ISO strings. */
  cards: Record<string, Record<string, unknown>>;
  /** Lessons you have read (reached the end of), with when. Older versions saved every lesson you opened. */
  opened: Record<string, string>;
  /** Every answer you gave: card key, grade 1 to 4, time, and whether the card was new. */
  log: { k: string; g: number; t: string; n?: 1 }[];
  /** Quiz results by topic: best and last score, out of `of`, and when you last took it. */
  quiz: Record<string, { best: number; last: number; of: number; at: string }>;
  /** Topics where you tried the "explain it back" check: how many key points you covered. */
  explained: Record<string, { covered: number; of: number; at: string }>;
  /** Roadmap "you're done when" items you ticked, by key (see checkKey), with when you ticked them. */
  checks: Record<string, string>;
  /** Your own choices. They override the defaults in config.ts and the dates in subject files. */
  settings: { examDates: Record<string, string>; newPerDay?: number; focus?: string };
};

const KEY = 'study-flow:progress:v1';
const MAX_LOG = 20000;
const empty: Progress = { cards: {}, opened: {}, log: [], quiz: {}, explained: {}, checks: {}, settings: { examDates: {} } };

/** Fills in anything missing, so progress saved by an older version still loads. */
export function normalize(raw: Partial<Progress>): Progress {
  return { ...empty, ...raw, settings: { ...empty.settings, ...raw.settings, examDates: { ...raw.settings?.examDates } } };
}

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? normalize(JSON.parse(raw)) : empty;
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

export function saveExplained(topicId: string, covered: number, of: number) {
  updateProgress((p) => ({ ...p, explained: { ...p.explained, [topicId]: { covered, of, at: new Date().toISOString() } } }));
}

/** One roadmap check item. Keyed by its text, so reordering stages keeps your ticks. */
export const checkKey = (roadmapId: string, text: string) => `${roadmapId}::${text}`;

export function toggleCheck(key: string) {
  updateProgress((p) => {
    const checks = { ...p.checks };
    if (checks[key]) delete checks[key]; else checks[key] = new Date().toISOString();
    return { ...p, checks };
  });
}

export function setExamDate(subjectId: string, date: string) {
  updateProgress((p) => {
    const examDates = { ...p.settings.examDates };
    if (date) examDates[subjectId] = date; else delete examDates[subjectId];
    return { ...p, settings: { ...p.settings, examDates } };
  });
}

/** The one subject or roadmap you work on first. Today shows it on top. */
export function setFocus(id: string | undefined) {
  updateProgress((p) => ({ ...p, settings: { ...p.settings, focus: id } }));
}

export function setNewPerDay(n: number | undefined) {
  updateProgress((p) => ({ ...p, settings: { ...p.settings, newPerDay: n } }));
}

/** Replaces everything with a backup file's content. */
export function importProgress(raw: unknown) {
  if (typeof raw !== 'object' || raw === null || !('cards' in raw)) throw new Error('This file is not a Study Flow backup.');
  updateProgress(() => normalize(raw as Partial<Progress>));
}

export function resetProgress() {
  updateProgress(() => empty);
}

/** A subject's exam date: the one you set, or else the one in its file. */
export const examDateOf = (p: Progress, subject: { id: string; examDate?: string }) =>
  p.settings.examDates[subject.id] || subject.examDate;
