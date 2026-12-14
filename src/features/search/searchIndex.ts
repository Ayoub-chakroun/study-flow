import { content, loadAllLessonText } from '../../core/content';
import type { LessonText } from '../../types';
import { examName } from '../exams/names';

/**
 * Everything you can search, built from the content bundle. Lessons are first searched by their
 * title, tags and key points; their full text joins once the lesson files have loaded.
 * To make a new kind of content searchable, add a loop that pushes its entries here.
 */
export type Entry = {
  kind: 'Lesson' | 'Flashcard' | 'Exam' | 'French word';
  title: string;
  /** Plain text to search and to cut the preview from. */
  text: string;
  to: string;
  /** Where it lives, e.g. the subject or the lesson. */
  where?: string;
  /** For flashcards: the original text with its maths, shown instead of the plain preview. */
  md?: { title: string; text: string };
};

/** Lowercase, no accents: "Espérance" matches "esperance". */
export const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const greek = new Set(['alpha', 'beta', 'gamma', 'delta', 'lambda', 'mu', 'sigma', 'omega', 'theta', 'pi', 'phi', 'rho', 'epsilon']);

/** Rough Markdown and LaTeX clean-up, so previews read as plain text. */
export const plain = (md: string) =>
  md
    .replace(/<[^>]+>/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    // Greek letters keep their name (\sigma -> sigma); other commands like \frac are dropped.
    .replace(/\\([a-zA-Z]+)/g, (_, w: string) => (greek.has(w.toLowerCase()) ? ` ${w} ` : ' '))
    .replace(/[#*_`>$\\{}|[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const subjectOf = (topicId: string) => content.subjects.find((s) => s.topics.includes(topicId))?.title;

function build(lessons: Record<string, LessonText> = {}): Entry[] {
  const out: Entry[] = [];
  for (const t of Object.values(content.topics)) {
    const levels = lessons[t.id]?.levels ?? {};
    const body = [levels.standard ?? Object.values(levels)[0] ?? '', ...t.keyPoints].join(' ');
    out.push({ kind: 'Lesson', title: t.title, text: plain(`${t.tags.join(' ')} ${body}`), to: `/topic/${t.id}`, where: subjectOf(t.id) });
    for (const c of t.cards)
      out.push({ kind: 'Flashcard', title: plain(c.front), text: plain(c.back), to: `/topic/${t.id}`, where: t.title, md: { title: c.front, text: c.back } });
  }
  for (const e of Object.values(content.exams)) {
    const subject = content.subjects.find((s) => s.id === e.subject)?.title;
    for (const x of e.exercises)
      out.push({ kind: 'Exam', title: `${examName(e)}, ${x.title}`, text: plain(x.body), to: `/exam/${e.id}`, where: subject });
    for (const term of e.terms)
      out.push({ kind: 'French word', title: term.term, text: term.meaning, to: `/exam/${e.id}`, where: `${subject}, ${examName(e)}` });
  }
  // The same French word can appear in several exams: keep the first one.
  const seen = new Set<string>();
  return out.filter((x) => x.kind !== 'French word' || (!seen.has(fold(x.title)) && !!seen.add(fold(x.title))));
}

const prepare = (list: Entry[]) => list.map((e) => ({ ...e, ft: fold(e.title), fx: fold(e.text) }));
let entries = prepare(build());

let full: Promise<boolean> | undefined;
/** Adds every lesson's full text to the search. Resolves true once it is in (done once). */
export function loadFullText() {
  return (full ??= loadAllLessonText().then((lessons) => {
    entries = prepare(build(lessons));
    return true;
  }));
}

const weight: Record<Entry['kind'], number> = { Lesson: 3, 'French word': 2.5, Flashcard: 2, Exam: 1 };

/** Entries that contain every word you typed, best first. A match in the title counts most. */
export function search(query: string, limit = 40) {
  const words = fold(query).split(/\s+/).filter((w) => w.length > 1 || /\d/.test(w));
  if (!words.length) return [];
  const hits = [];
  for (const e of entries) {
    let score = 0;
    let ok = true;
    for (const w of words) {
      const inTitle = e.ft.includes(w);
      const inText = e.fx.includes(w);
      if (!inTitle && !inText) { ok = false; break; }
      score += (inTitle ? 4 : 0) + (inText ? 1 : 0) + (e.ft.startsWith(w) ? 2 : 0);
    }
    if (ok) hits.push({ e, score: score * weight[e.kind] });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit).map((h) => ({ ...h.e, snippet: snippet(h.e.text, h.e.fx, words) }));
}

/** About 140 characters around the first word that matched. */
function snippet(text: string, folded: string, words: string[]) {
  const at = Math.min(...words.map((w) => folded.indexOf(w)).filter((i) => i >= 0), Infinity);
  if (!isFinite(at)) return text.slice(0, 140) + (text.length > 140 ? '…' : '');
  const start = Math.max(0, at - 50);
  const s = text.slice(start, start + 140);
  return (start > 0 ? '…' : '') + s + (start + 140 < text.length ? '…' : '');
}
