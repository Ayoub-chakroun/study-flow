/** App-wide settings in one place, so nothing is scattered through the screens. */
export const config = {
  appName: 'Study Flow',
  /**
   * How each kind of subject in content/ is shown. Add a kind here to support it.
   * `color` is a CSS variable from index.css, used for the notebook spine.
   */
  kinds: {
    course: { label: 'Uni course', color: 'var(--spine-course)' },
    language: { label: 'Language', color: 'var(--spine-language)' },
    stack: { label: 'Roadmap', color: 'var(--spine-stack)' },
    project: { label: 'Goal', color: 'var(--spine-language)' },
  } as Record<string, { label: string; color: string }>,
  /** Flashcard review settings. */
  review: {
    /** Most new cards you meet in one day, so reviews never pile up. */
    newPerDay: 20,
    /** How sure the app tries to keep you of each card when it comes back (0.9 = 90%). */
    retention: 0.9,
    /** A card you miss comes back in the same session if it is due again within this many minutes. */
    sameSessionMinutes: 30,
  },
  quiz: {
    /** How many questions a mixed subject quiz asks. */
    mixedSize: 10,
  },
};

/**
 * Lesson levels a topic can offer, in the order the switch shows them.
 * A topic file adds one with a section like "## Learn (beginner)".
 */
export const levels = [
  { id: 'standard', label: 'Standard', hint: 'The short version' },
  { id: 'beginner', label: 'Beginner', hint: 'Slower, with more examples' },
];

/**
 * How the Library and Today screens group things. The first group whose `test` matches wins.
 * Add a group here (for example a Semester 3) and it shows up everywhere.
 */
export const groups: { id: string; label: string; note: string; test: (x: { kind: string; semester?: string }) => boolean }[] = [
  { id: 'l1', label: 'First year (L1)', note: 'Last year\'s ISIMM courses, kept for revision. No exams this year.', test: (x) => x.kind === 'course' && /^L1/.test(x.semester ?? '') },
  { id: 's1', label: 'Semester 1', note: 'These exams come first.', test: (x) => x.kind === 'course' && /S1/.test(x.semester ?? '') },
  { id: 's2', label: 'Semester 2', note: 'Later in the year, no countdown yet.', test: (x) => x.kind === 'course' && /S2/.test(x.semester ?? '') },
  { id: 'projects', label: 'Goals', note: 'Things you want to build. Each one has small steps that lead to it.', test: (x) => x.kind === 'project' },
  { id: 'paths', label: 'Languages and roadmaps', note: 'Your own learning, no exams.', test: (x) => x.kind !== 'course' },
  { id: 'extra', label: 'Extra notes', note: 'General notes, not from a class file.', test: () => true },
];

export function groupItems<T extends { kind: string; semester?: string }>(items: T[]) {
  return groups
    .map((g) => ({ ...g, items: items.filter((x) => groups.find((h) => h.test(x)) === g) }))
    .filter((g) => g.items.length > 0);
}

export const kindOf = (kind: string) =>
  config.kinds[kind] ?? { label: kind, color: 'var(--muted)' };
