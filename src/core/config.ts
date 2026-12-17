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
    career: { label: 'Job path', color: 'var(--spine-stack)' },
    track: { label: 'Skill track', color: 'var(--spine-language)' },
    project: { label: 'Goal', color: 'var(--spine-language)' },
    practice: { label: 'Practice project', color: 'var(--spine-language)' },
  } as Record<string, { label: string; color: string }>,
  /** Flashcard review settings. */
  review: {
    /** Most new cards you meet in one day, so reviews never pile up. */
    newPerDay: 20,
    /** While an exam is coming up, most new cards a day from lessons outside your exam courses. */
    newOtherPerDay: 5,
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
 * Lesson levels a topic can offer. The first one is the default.
 * A topic file adds one with a section like "## Learn (beginner)".
 * "beginner" is the step-by-step version for someone starting from zero. It is usually longer,
 * so it is never called "short" or "full": the labels say how it teaches, not how long it is.
 * `offer` is the small link that switches to this level from another one.
 */
export const levels = [
  { id: 'standard', label: 'Lesson', offer: 'Back to the regular lesson' },
  { id: 'beginner', label: 'Step by step', offer: 'Need it simpler? Read it step by step' },
];

/**
 * How the Library, Today and Exams screens group things: by school year first, then by semester.
 * The first group whose `test` matches wins; groups show in this order.
 * Add a group here (for example a third year) and it shows up everywhere.
 */
type Groupable = { kind: string; semester?: string };
/** `short` is the name on a switch or tab, where the full label would not fit on a phone. */
export const groups: { id: string; label: string; short?: string; note: string; test: (x: Groupable) => boolean }[] = [
  { id: 'l2', label: 'This year (L2)', short: 'This year', note: 'Your courses and exams this year.', test: (x) => x.kind === 'course' && !/^L1/.test(x.semester ?? '') && /S[12]/.test(x.semester ?? '') },
  { id: 'l1', label: 'First year (L1)', short: 'First year', note: 'Last year\'s courses, kept for revision. No exams this year.', test: (x) => x.kind === 'course' && /^L1/.test(x.semester ?? '') },
  { id: 'careers', label: 'Job paths', note: 'Each one leads to a job. Finish the roadmaps on its line first, in order.', test: (x) => x.kind === 'career' },
  { id: 'tracks', label: 'Skill tracks', note: 'One skill in depth, or a project to practise on. Each one feeds a job path or a goal.', test: (x) => x.kind === 'track' || x.kind === 'language' || x.kind === 'practice' },
  { id: 'projects', label: 'Goals', note: 'Things you want to build, easiest first. Each one has small steps that lead to it.', test: (x) => x.kind === 'project' },
  { id: 'paths', label: 'Other roadmaps', note: 'Your own learning, no exams.', test: (x) => x.kind !== 'course' },
  { id: 'extra', label: 'Extra notes', note: 'General notes, not from a class file.', test: () => true },
];

/** Semester headings inside a year. Items with no semester go in one section with no heading. */
const semesters = [
  { id: 's1', label: 'Semester 1', test: (x: Groupable) => /S1/.test(x.semester ?? '') },
  { id: 's2', label: 'Semester 2', test: (x: Groupable) => /S2/.test(x.semester ?? '') },
];

export function groupItems<T extends Groupable>(items: T[]) {
  return groups
    .map((g) => {
      const mine = items.filter((x) => groups.find((h) => h.test(x)) === g);
      const split = semesters.map((s) => ({ id: `${g.id}-${s.id}`, label: s.label, items: mine.filter((x) => semesters.find((h) => h.test(x)) === s) }));
      const rest = mine.filter((x) => !semesters.some((h) => h.test(x)));
      const sections = [...split, { id: `${g.id}-other`, label: '', items: rest }].filter((s) => s.items.length > 0);
      // One unnamed section when the semester headings would add nothing.
      return { ...g, items: mine, sections: sections.length > 1 ? sections : [{ id: g.id, label: '', items: mine }] };
    })
    .filter((g) => g.items.length > 0);
}

export const kindOf = (kind: string) =>
  config.kinds[kind] ?? { label: kind, color: 'var(--muted)' };
