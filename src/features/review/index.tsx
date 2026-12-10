import type { Feature } from '../../core/feature';
import { ReviewScreen } from './ReviewScreen';

/** Flashcard review sessions. Opened from Today, a subject or a topic, so it has no tab of its own. */
export default {
  id: 'review',
  routes: [{ path: '/review', element: <ReviewScreen /> }],
} satisfies Feature;
