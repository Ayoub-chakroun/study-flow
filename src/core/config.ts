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
