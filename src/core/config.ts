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

export const kindOf = (kind: string) =>
  config.kinds[kind] ?? { label: kind, color: 'var(--muted)' };
