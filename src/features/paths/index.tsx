import { Navigate } from 'react-router';
import type { Feature } from '../../core/feature';

/**
 * Roadmaps, languages and goals now live in Courses, under "Beyond class",
 * so the tab bar keeps to the places you use for exams. This keeps old links working.
 */
export default {
  id: 'paths',
  routes: [{ path: '/paths', element: <Navigate to="/courses?shelf=beyond" replace /> }],
} satisfies Feature;
