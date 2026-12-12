import data from '../generated/content.json';
import type { ContentBundle } from '../types';
import { getPrefs } from './prefs';

const bundle = data as unknown as ContentBundle;

/**
 * In French, every topic that has a French version shows it instead, and subjects use
 * their title_fr. Changing the language reloads the page, so this runs once.
 */
function localize(b: ContentBundle): ContentBundle {
  if (getPrefs().lang !== 'fr') return b;
  const topics = Object.fromEntries(
    Object.entries(b.topics).map(([id, t]) => [id, t.fr ? { ...t, ...t.fr, lang: 'fr', fr: undefined } : t]),
  );
  const subjects = b.subjects.map((s) => (typeof s.meta.title_fr === 'string' ? { ...s, title: s.meta.title_fr } : s));
  return { ...b, topics, subjects };
}

/** All study content, built from content/ by `npm run content`. */
export const content = localize(bundle);
