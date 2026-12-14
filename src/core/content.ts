import { useEffect, useState } from 'react';
import data from '../generated/content.json';
import type { ContentIndex, Lesson, LessonText } from '../types';
import { getPrefs } from './prefs';

const bundle = data as unknown as ContentIndex;
/** Changing the language reloads the page, so this is read once. */
const lang = getPrefs().lang === 'fr' ? 'fr' : 'en';

/**
 * In French, every topic that has a French version shows it instead, and subjects use
 * their title_fr.
 */
function localize(b: ContentIndex): ContentIndex {
  if (lang !== 'fr') return b;
  const topics = Object.fromEntries(
    Object.entries(b.topics).map(([id, t]) => [id, t.fr ? { ...t, ...t.fr, lang: 'fr', fr: undefined } : t]),
  );
  const subjects = b.subjects.map((s) => (typeof s.meta.title_fr === 'string' ? { ...s, title: s.meta.title_fr } : s));
  return { ...b, topics, subjects };
}

/**
 * All study content except the lesson text, built from content/ by `npm run content`.
 * It loads with the app, so Today, Exams, quizzes and flashcards work at once.
 */
export const content = localize(bundle);

/**
 * Lesson text, one file per course and language. Each file is its own download, fetched
 * the first time you open a lesson of that course. The offline cache (see vite.config.ts)
 * also saves every file in the background, so lessons work offline after the first visit.
 */
const files = import.meta.glob<Record<string, LessonText>>('../generated/lessons/*.json', { import: 'default' });
const loading = new Map<string, Promise<Record<string, LessonText>>>();

function loadFile(chunk: string) {
  let p = loading.get(chunk);
  if (!p) {
    const load = files[`../generated/lessons/${chunk}.${lang}.json`];
    p = load ? load() : Promise.resolve({});
    // If it fails (offline before the cache is ready), let the next try fetch it again.
    p.catch(() => loading.delete(chunk));
    loading.set(chunk, p);
  }
  return p;
}

/** A topic with its lesson text, or undefined if there is no such topic. */
export async function loadLesson(id: string): Promise<Lesson | undefined> {
  const info = content.topics[id];
  if (!info) return undefined;
  const text = (await loadFile(info.chunk))[id];
  return { ...info, sections: text?.sections ?? {}, levels: text?.levels ?? {} };
}

/** The lesson text of every topic, by topic id. Files that can't load are skipped. */
export async function loadAllLessonText(): Promise<Record<string, LessonText>> {
  const chunks = new Set(Object.values(content.topics).map((t) => t.chunk));
  const parts = await Promise.all([...chunks].map((c) => loadFile(c).catch(() => ({}))));
  return Object.assign({}, ...parts);
}

/** Loads a lesson for a screen. `failed` is true when it couldn't load; `retry` tries again. */
export function useLesson(id: string | undefined) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<{ key: string; lesson?: Lesson; failed?: boolean }>();
  const key = `${id}:${attempt}`;
  useEffect(() => {
    if (!id) return;
    let live = true;
    loadLesson(id).then(
      (lesson) => { if (live) setState({ key, lesson }); },
      () => { if (live) setState({ key, failed: true }); },
    );
    return () => { live = false; };
  }, [id, key]);
  // Until the new lesson is in, show nothing rather than the one you came from.
  const now = state?.key === key ? state : undefined;
  return { lesson: now?.lesson, failed: !!now?.failed, retry: () => setAttempt((n) => n + 1) };
}
