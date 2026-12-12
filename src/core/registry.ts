import type { Feature } from './feature';

// Every src/features/*/index.tsx is loaded automatically.
const modules = import.meta.glob<{ default: Feature }>('../features/*/index.tsx', { eager: true });

export const features: Feature[] = Object.values(modules)
  .map((m) => m.default)
  .filter((f) => f.enabled !== false);

export const tabs = features
  .flatMap((f) => (f.tab ? [f.tab] : []))
  .sort((a, b) => a.order - b.order);

/** The places you move between. On a phone these fill the bottom bar, so keep it to five. */
export const mainTabs = tabs.filter((t) => !t.secondary);
/** Tools like Settings: bottom of the sidebar on PC, a button in the page header on a phone. */
export const toolTabs = tabs.filter((t) => t.secondary);
