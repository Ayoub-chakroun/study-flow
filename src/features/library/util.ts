import type { CSSProperties } from 'react';
import { groups, kindOf } from '../../core/config';

/** Sets --spine to the colour of a subject's kind (course, language, roadmap...). */
export const spine = (kind: string) => ({ '--spine': kindOf(kind).color }) as CSSProperties;

/** Whole days from today to an ISO date; negative once it has passed. */
export function daysUntil(date: string) {
  const ms = Date.parse(date) - Date.parse(new Date().toISOString().slice(0, 10));
  return Math.round(ms / 864e5);
}

/** The Courses switch a subject sits under, so "back" returns to the same list. */
export function shelfLink(x: { kind: string; semester?: string }) {
  const g = groups.find((h) => h.test(x));
  if (!g || g.id === 'l2') return '/courses';
  return g.id === 'l1' ? '/courses?shelf=l1' : '/courses?shelf=beyond';
}

/** Roadmaps this one builds on or runs beside, from needs_first: and goes_with: in roadmap.yaml. */
export const related = (meta: Record<string, unknown>, key: 'needs_first' | 'goes_with') =>
  (Array.isArray(meta[key]) ? meta[key] : []) as { roadmap: string; why: string }[];
