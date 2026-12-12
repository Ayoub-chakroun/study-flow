import type { CSSProperties } from 'react';
import { kindOf } from '../../core/config';

/** Sets --spine to the colour of a subject's kind (course, language, roadmap...). */
export const spine = (kind: string) => ({ '--spine': kindOf(kind).color }) as CSSProperties;

/** Whole days from today to an ISO date; negative once it has passed. */
export function daysUntil(date: string) {
  const ms = Date.parse(date) - Date.parse(new Date().toISOString().slice(0, 10));
  return Math.round(ms / 864e5);
}
