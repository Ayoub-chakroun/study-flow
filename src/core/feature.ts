import type { ReactNode } from 'react';

/**
 * A feature is a self-contained part of the app (Library, Exams, Flashcards...).
 * To add one: create src/features/<name>/index.tsx that default-exports a Feature.
 * It is picked up automatically: no other file needs to change.
 */
export type Feature = {
  /** Unique id, e.g. "library". */
  id: string;
  /** Screens this feature adds. Paths are relative to the app root, e.g. "library" or "topic/:id". */
  routes: { path: string; element: ReactNode }[];
  /** Optional entry in the navigation (bottom bar on phones, sidebar on PC). Lower `order` comes first. */
  tab?: {
    label: string; path: string; order: number; icon?: ReactNode;
    /** A tool rather than a place (Settings): shown at the bottom of the sidebar on PC and left out of the phone tab bar. */
    secondary?: boolean;
  };
  /** Set to false to switch a feature off without deleting it. */
  enabled?: boolean;
};
