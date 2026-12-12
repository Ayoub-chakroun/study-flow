import { usePrefs } from './prefs';

/**
 * UI translations. The English text is the key, so a string with no translation yet
 * still shows in English instead of breaking. Write {name} for a value to fill in.
 * Lessons are not translated here: a topic adds a French lesson with "## Learn (fr)".
 */
const fr: Record<string, string> = {
  // Navigation
  Today: "Aujourd'hui",
  Exams: 'Examens',
  Library: 'Bibliothèque',
  Search: 'Recherche',
  Settings: 'Réglages',
  // Sources
  Sources: 'Sources',
  'Written from these class files. Open one to check a detail against the original.':
    'Écrit à partir de ces fichiers de cours. Ouvre-en un pour vérifier un détail dans l’original.',
};

/** Nouns that change in the plural: English singular -> [French singular, French plural]. */
const frNouns: Record<string, [string, string]> = {
  card: ['carte', 'cartes'],
  lesson: ['leçon', 'leçons'],
  flashcard: ['carte mémoire', 'cartes mémoire'],
  'quiz question': ['question de quiz', 'questions de quiz'],
  question: ['question', 'questions'],
  subject: ['matière', 'matières'],
  day: ['jour', 'jours'],
  quiz: ['quiz', 'quiz'],
  exercise: ['exercice', 'exercices'],
  min: ['min', 'min'],
};

const fill = (s: string, vars?: Record<string, string | number>) =>
  vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;

export type T = ((text: string, vars?: Record<string, string | number>) => string) & {
  /** "3 cards" / "3 cartes". */
  n: (count: number, singular: string, plural?: string) => string;
  lang: 'en' | 'fr';
  /** Locale for dates, like "fr-FR". */
  locale: string;
};

export function translator(lang: 'en' | 'fr'): T {
  const t = ((text, vars) => fill(lang === 'fr' ? (fr[text] ?? text) : text, vars)) as T;
  t.n = (count, singular, plural) => {
    if (lang === 'fr') {
      const forms = frNouns[singular];
      const word = forms ? forms[count > 1 ? 1 : 0] : singular;
      return `${count} ${word}`;
    }
    return `${count} ${count === 1 ? singular : (plural ?? `${singular}s`)}`;
  };
  t.lang = lang;
  t.locale = lang === 'fr' ? 'fr-FR' : 'en-GB';
  return t;
}

/** The translate function for the language picked in Settings. */
export function useT(): T {
  return translator(usePrefs().lang);
}
