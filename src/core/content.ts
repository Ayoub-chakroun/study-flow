import data from '../generated/content.json';
import type { ContentBundle } from '../types';

/** All study content, built from content/ by `npm run content`. */
export const content = data as unknown as ContentBundle;
