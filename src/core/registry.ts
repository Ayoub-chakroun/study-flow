import type { Feature } from './feature';

// Every src/features/*/index.tsx is loaded automatically.
const modules = import.meta.glob<{ default: Feature }>('../features/*/index.tsx', { eager: true });

export const features: Feature[] = Object.values(modules)
  .map((m) => m.default)
  .filter((f) => f.enabled !== false);

export const tabs = features
  .flatMap((f) => (f.tab ? [f.tab] : []))
  .sort((a, b) => a.order - b.order);
