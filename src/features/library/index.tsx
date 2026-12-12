import type { Feature } from '../../core/feature';
import { icons } from '../../core/icons';
import { RoadmapScreen, SubjectScreen, TopicScreen } from './screens';
import { CoursesScreen } from './shelves';

/** Uni courses, their lessons and the lesson reader. Roadmaps and goals live under Paths. */
export default {
  id: 'library',
  tab: { label: 'Courses', path: '/courses', order: 20, icon: icons.courses },
  routes: [
    { path: '/courses', element: <CoursesScreen /> },
    { path: '/subject/:id', element: <SubjectScreen /> },
    { path: '/roadmap/:id', element: <RoadmapScreen /> },
    { path: '/topic/:id', element: <TopicScreen /> },
  ],
} satisfies Feature;
