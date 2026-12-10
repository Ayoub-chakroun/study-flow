import type { Feature } from '../../core/feature';
import { icons } from '../../core/icons';
import { LibraryScreen, RoadmapScreen, SubjectScreen, TopicScreen } from './screens';

export default {
  id: 'library',
  tab: { label: 'Library', path: '/library', order: 30, icon: icons.library },
  routes: [
    { path: '/library', element: <LibraryScreen /> },
    { path: '/subject/:id', element: <SubjectScreen /> },
    { path: '/roadmap/:id', element: <RoadmapScreen /> },
    { path: '/topic/:id', element: <TopicScreen /> },
  ],
} satisfies Feature;
