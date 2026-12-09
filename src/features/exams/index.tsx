import type { Feature } from '../../core/feature';
import { icons } from '../../core/icons';
import { Placeholder } from '../../core/Placeholder';

export default {
  id: 'exams',
  tab: { label: 'Exams', path: '/exams', order: 30, icon: icons.exams },
  routes: [{ path: '/exams', element: <Placeholder title="Exams" note="Past exams, timed mock exams and revision sheets will live here (M4)." /> }],
} satisfies Feature;
