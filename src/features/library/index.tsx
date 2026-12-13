import type { Feature } from '../../core/feature';
import { icons } from '../../core/icons';
import { RoadmapScreen, SubjectScreen, TopicScreen } from './screens';
import { CoursesScreen } from './shelves';

/** Courses (with roadmaps and goals under "Beyond class"), their lessons and the lesson reader. */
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
