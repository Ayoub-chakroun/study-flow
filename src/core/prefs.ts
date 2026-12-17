import { useSyncExternalStore } from 'react';

/** Look and feel choices, saved on this device and applied to the whole page. */
export type Prefs = { theme: 'system' | 'light' | 'dark' | 'mono' | 'cahier'; font: 'readable' | 'system' | 'serif' | 'space'; size: 'small' | 'normal' | 'large' | 'xlarge'; lang: 'en' | 'fr' };

export const prefOptions = {
  theme: [
    { id: 'system', label: 'Match my phone', paper: '#F3F5F8', ink: '#16213A', accent: '#2F4BD8', split: '#2C2C2E' },
    { id: 'light', label: 'Light', paper: '#F3F5F8', ink: '#16213A', accent: '#2F4BD8' },
    { id: 'dark', label: 'Dark', paper: '#2C2C2E', ink: '#E5E5E7', accent: '#409CFF' },
    { id: 'mono', label: 'Mono Ice', paper: '#000000', ink: '#F4F6F8', accent: '#5CC8FF', special: true },
    { id: 'cahier', label: 'Cahier', paper: '#FCFCFF', ink: '#1D4AAE', accent: '#E5484D', special: true, notebook: true },
  ],
  font: [
    { id: 'readable', label: 'Atkinson Hyperlegible', note: 'Default, easy to read', family: "'Atkinson Hyperlegible Next Variable', sans-serif" },
    { id: 'system', label: 'Phone font', note: 'Your phone\'s own style', family: 'system-ui, sans-serif' },
    { id: 'serif', label: 'Georgia', note: 'Book style', family: 'Georgia, serif' },
    { id: 'space', label: 'Space Grotesk', note: 'Techy and sharp', family: "'Space Grotesk Variable', sans-serif" },
  ],
  lang: [
    { id: 'en', label: 'English' },
    { id: 'fr', label: 'Français' },
  ],
  size: [
    { id: 'small', label: 'Small' },
    { id: 'normal', label: 'Normal' },
    { id: 'large', label: 'Large' },
    { id: 'xlarge', label: 'Extra large' },
  ],
} as const;

const KEY = 'study-flow-prefs';
// Base text size in px for each choice, in even 2px steps. Lesson text is 1.125 times this
// (about 14.6, 16.9, 19.1 and 21.4px). Saved choices keep their name, so they need no change.
const sizes: Record<Prefs['size'], number> = { small: 13, normal: 15, large: 17, xlarge: 19 };
const defaults: Prefs = { theme: 'system', font: 'readable', size: 'normal', lang: 'en' };

function load(): Prefs {
  try {
    const saved: Prefs = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
    // A size saved under a name the app no longer knows falls back to Normal.
    if (!(saved.size in sizes)) saved.size = defaults.size;
    return saved;
  } catch {
    return defaults;
  }
}

let current = load();
const listeners = new Set<() => void>();

/** Puts the saved choices on the page. Called once at start and after each change. */
export function applyPrefs() {
  const root = document.documentElement;
  root.dataset.theme = current.theme;
  root.lang = current.lang;
  root.dataset.font = current.font;
  root.style.fontSize = `${sizes[current.size]}px`;
  const dark = current.theme === 'dark' || current.theme === 'mono' || (current.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', current.theme === 'mono' ? '#000000' : current.theme === 'cahier' ? '#FCFCFF' : dark ? '#1C1C1E' : '#F3F5F8'));
}

export function setPref<K extends keyof Prefs>(key: K, value: Prefs[K]) {
  current = { ...current, [key]: value };
  localStorage.setItem(KEY, JSON.stringify(current));
  applyPrefs();
  listeners.forEach((l) => l());
  // Lessons are picked once at start, so a new language reloads the page to swap them.
  if (key === 'lang') location.reload();
}

/** The saved choices, outside React. */
export function getPrefs() {
  return current;
}

export function usePrefs() {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    () => current,
  );
}
