import type { Feature } from '../../core/feature';
import { LibraryScreen, RoadmapScreen, SubjectScreen, TopicScreen } from './screens';

export default {
  id: 'library',
  tab: { label: 'Library', path: '/library', order: 20 },
  routes: [
    { path: '/library', element: <LibraryScreen /> },
    { path: '/subject/:id', element: <SubjectScreen /> },
    { path: '/roadmap/:id', element: <RoadmapScreen /> },
    { path: '/topic/:id', element: <TopicScreen /> },
  ],
} satisfies Feature;
