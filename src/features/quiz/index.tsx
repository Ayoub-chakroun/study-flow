import type { Feature } from '../../core/feature';
import { QuizScreen } from './QuizScreen';

/** Multiple-choice quizzes, for one lesson or mixed across a subject. Opened from a lesson or a subject. */
export default {
  id: 'quiz',
  routes: [{ path: '/quiz', element: <QuizScreen /> }],
} satisfies Feature;
