import type { Feature } from '../../core/feature';
import { Placeholder } from '../../core/Placeholder';

export default {
  id: 'exams',
  tab: { label: 'Exams', path: '/exams', order: 30 },
  routes: [{ path: '/exams', element: <Placeholder title="Exams" note="Exam packs and mock exams arrive in M4." /> }],
} satisfies Feature;
