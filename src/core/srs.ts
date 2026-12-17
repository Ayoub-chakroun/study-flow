import { useEffect, useState } from 'react';
import { DefaultScheduler, Rating } from 'ts-fsrs';
import { config } from './config';
import { content } from './content';
import { examDateOf, getProgress, localDay, updateProgress, type Progress } from './progress';
import type { Card } from '../types';

/**
 * Spaced repetition: each card comes back just before you would forget it.
 * The timing comes from FSRS (ts-fsrs), the same method Anki uses.
 */

type Scheduler = DefaultScheduler<'FSRS-7'>;
type SchedCard = Parameters<Scheduler['review']>[0]['card'];

let scheduler: Promise<Scheduler> | undefined;
const getScheduler = () =>
  (scheduler ??= DefaultScheduler({ desiredRetention: config.review.retention, enableFuzz: true }));

/** The scheduler, once it has loaded (it loads in a few milliseconds). */
export function useScheduler() {
  const [s, setS] = useState<Scheduler>();
  useEffect(() => { getScheduler().then(setS); }, []);
  return s;
}

/** The four answers, from worst to best. `hint` says when to pick each one. */
export const grades = [
  { grade: Rating.Again, label: 'Forgot', hint: "I didn't know it", key: '1' },
  { grade: Rating.Hard, label: 'Hard', hint: 'I got it, but slowly', key: '2' },
  { grade: Rating.Good, label: 'Got it', hint: 'I knew it', key: '3' },
  { grade: Rating.Easy, label: 'Easy', hint: 'Too easy', key: '4' },
] as const;
export type GradeValue = (typeof grades)[number]['grade'];

/** A short, stable id for a card: its topic plus a hash of its question, so reordering cards keeps your progress. */
export function cardKey(topicId: string, card: Card) {
  let h = 0x811c9dc5;
  for (const ch of card.keyFront ?? card.front) h = Math.imul(h ^ ch.charCodeAt(0), 0x01000193);
  return `${topicId}:${(h >>> 0).toString(36)}`;
}

export type DeckCard = Card & { key: string; topicId: string };

/** Which cards a review session covers: one topic, one subject, or everything. */
export type Scope = { topic?: string; subject?: string; weak?: boolean };

function topicsIn(scope: Scope) {
  if (scope.topic) return [scope.topic];
  const subjects = scope.subject ? content.subjects.filter((s) => s.id === scope.subject) : content.subjects;
  return [...subjects.flatMap((s) => s.topics), ...(scope.subject ? [] : content.roadmaps.flatMap((r) => r.stages.flatMap((st) => st.topics ?? [])))];
}

const toDate = (v: unknown) => new Date(v as string);

/** Saved cards keep their dates as text; the scheduler needs Date objects back. */
function revive(saved: Record<string, unknown>): SchedCard {
  return { ...saved, dueAt: toDate(saved.dueAt), lastReviewAt: saved.lastReviewAt ? toDate(saved.lastReviewAt) : null } as SchedCard;
}

export const newToday = (p: Progress) => {
  const today = localDay();
  return p.log.filter((l) => l.n && localDay(new Date(l.t)) === today).length;
};

/**
 * Cards to study now, in the scope given: cards that are due, then new cards.
 * New cards only come from lessons you have opened, so you read before you test yourself,
 * and at most `newPerDay` a day. A single-topic session skips both limits, because you asked for it.
 */
export function buildDeck(scope: Scope, p: Progress = getProgress(), now = new Date()) {
  if (scope.weak) return { due: weakCards(p), fresh: [] as DeckCard[], freshWaiting: 0 };
  const due: (DeckCard & { dueAt: number })[] = [];
  const fresh: DeckCard[] = [];
  for (const topicId of new Set(topicsIn(scope))) {
    const t = content.topics[topicId];
    if (!t) continue;
    for (const c of t.cards) {
      const key = cardKey(topicId, c);
      const saved = p.cards[key];
      if (saved) {
        const dueAt = Date.parse(saved.dueAt as string);
        if (dueAt <= now.getTime()) due.push({ ...c, key, topicId, dueAt });
      } else if (scope.topic || p.opened[topicId]) {
        fresh.push({ ...c, key, topicId });
      }
    }
  }
  due.sort((a, b) => a.dueAt - b.dueAt);
  const room = scope.topic ? fresh.length : Math.max(0, (p.settings.newPerDay ?? config.review.newPerDay) - newToday(p));
  // Across everything, new cards from courses with an exam coming up go first,
  // and other lessons add only a few a day, so they never push exam work down.
  const exam = new Set(content.subjects.filter((s) => (examDateOf(p, s) ?? '') >= localDay()).flatMap((s) => s.topics));
  if (!scope.topic && !scope.subject && exam.size > 0) {
    const other = fresh.filter((c) => !exam.has(c.topicId));
    const otherToday = p.log.filter((l) => l.n && localDay(new Date(l.t)) === localDay() && !exam.has(l.k.split(':')[0])).length;
    const mine = fresh.filter((c) => exam.has(c.topicId)).concat(other.slice(0, Math.max(0, config.review.newOtherPerDay - otherToday)));
    return { due, fresh: mine.slice(0, room), freshWaiting: fresh.length };
  }
  return { due, fresh: fresh.slice(0, room), freshWaiting: fresh.length };
}

/** Cards you keep missing: at least 2 "Again" answers among your last 5 on the card. Due or not. */
export function weakCards(p: Progress = getProgress()): (DeckCard & { dueAt: number })[] {
  const recent: Record<string, number[]> = {};
  for (const l of p.log) (recent[l.k] ??= []).push(l.g);
  const out: (DeckCard & { dueAt: number })[] = [];
  for (const topicId of new Set(topicsIn({}))) {
    const t = content.topics[topicId];
    if (!t) continue;
    for (const c of t.cards) {
      const key = cardKey(topicId, c);
      const last = (recent[key] ?? []).slice(-5);
      if (last.filter((g) => g === 1).length >= 2) out.push({ ...c, key, topicId, dueAt: 0 });
    }
  }
  return out;
}

/** When the card would come back for each answer, as short text like "10 min" or "4 days". */
export function previewIntervals(s: Scheduler, key: string, now = new Date()) {
  const saved = getProgress().cards[key];
  const card = saved ? revive(saved) : s.newCard({ now });
  const out: Record<number, string> = {};
  for (const item of s.preview({ card, now })) out[item.grade] = formatWait(item.card.dueAt.getTime() - now.getTime());
  return out;
}

/** Saves your answer and returns when the card is due next. */
export function answer(s: Scheduler, key: string, grade: GradeValue, now = new Date()) {
  const p = getProgress();
  const saved = p.cards[key];
  const { card } = s.review({ card: saved ? revive(saved) : s.newCard({ now }), grade, now });
  const stored = JSON.parse(JSON.stringify(card)) as Record<string, unknown>;
  updateProgress((q) => ({
    ...q,
    cards: { ...q.cards, [key]: stored },
    log: [...q.log, { k: key, g: grade, t: now.toISOString(), ...(saved ? {} : { n: 1 as const }) }],
  }));
  return card.dueAt;
}

export function formatWait(ms: number) {
  const min = Math.max(1, Math.round(ms / 60000));
  if (min < 60) return `${min} min`;
  const h = Math.round(min / 60);
  if (h < 24) return `${h} h`;
  const d = Math.round(h / 24);
  if (d < 31) return `${d} day${d === 1 ? '' : 's'}`;
  const mo = Math.round(d / 30);
  return mo < 12 ? `${mo} mo` : `${(d / 365).toFixed(1)} yr`;
}
