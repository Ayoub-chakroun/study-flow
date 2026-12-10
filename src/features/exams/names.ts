import type { Exam } from '../../types';

const TYPE_NAMES: Record<string, string> = { 'past-exam': 'Exam', 'revision-sheet': 'Revision sheet' };

/** "Exam 2025, principale" style name for lists and headings. */
export function examName(e: Exam) {
  const kind = e.meta?.kind === 'ds' ? 'DS' : e.meta?.kind === 'td' ? 'TD' : (TYPE_NAMES[e.type] ?? 'Exam');
  if (e.session && e.session.toLowerCase().startsWith(kind.toLowerCase())) return [e.session, e.year].filter(Boolean).join(', ');
  return [kind, e.year, e.session].filter(Boolean).join(' ').replace(/ (\D+)$/, ', $1');
}
