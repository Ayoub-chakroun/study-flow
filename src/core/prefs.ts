import { useSyncExternalStore } from 'react';

/** Look and feel choices, saved on this device and applied to the whole page. */
export type Prefs = { theme: 'system' | 'light' | 'dark' | 'mono'; font: 'readable' | 'system' | 'serif' | 'space'; size: 'small' | 'normal' | 'large' | 'xlarge' };

export const prefOptions = {
  theme: [
    { id: 'system', label: 'Match my phone' },
    { id: 'light', label: 'Light' },
    { id: 'dark', label: 'Dark' },
    { id: 'mono', label: 'Mono Ice (special)' },
  ],
  font: [
    { id: 'readable', label: 'Readable (default)' },
    { id: 'system', label: 'Phone font' },
    { id: 'serif', label: 'Book style' },
    { id: 'space', label: 'Space Grotesk (techy)' },
  ],
  size: [
    { id: 'small', label: 'Small' },
    { id: 'normal', label: 'Normal' },
    { id: 'large', label: 'Large' },
    { id: 'xlarge', label: 'Extra large' },
  ],
} as const;

const KEY = 'study-flow-prefs';
const sizes: Record<Prefs['size'], number> = { small: 15, normal: 17, large: 19, xlarge: 21 };
const defaults: Prefs = { theme: 'system', font: 'readable', size: 'normal' };

function load(): Prefs {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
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
  root.dataset.font = current.font;
  root.style.fontSize = `${sizes[current.size]}px`;
  const dark = current.theme === 'dark' || current.theme === 'mono' || (current.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', current.theme === 'mono' ? '#000000' : dark ? '#10151F' : '#F3F5F8'));
}

export function setPref<K extends keyof Prefs>(key: K, value: Prefs[K]) {
  current = { ...current, [key]: value };
  localStorage.setItem(KEY, JSON.stringify(current));
  applyPrefs();
  listeners.forEach((l) => l());
}

export function usePrefs() {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    () => current,
  );
}
