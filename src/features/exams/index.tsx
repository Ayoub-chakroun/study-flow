import type { Feature } from '../../core/feature';
import { icons } from '../../core/icons';
import { ExamScreen, ExamsScreen } from './screens';

export default {
  id: 'exams',
  tab: { label: 'Exams', path: '/exams', order: 20, icon: icons.exams },
  routes: [
    { path: '/exams', element: <ExamsScreen /> },
    { path: '/exam/:id', element: <ExamScreen /> },
  ],
} satisfies Feature;
