import type { Feature } from '../../core/feature';
import { icons } from '../../core/icons';
import { PathsScreen } from '../library/shelves';

/** Your own learning outside uni: goals, roadmaps and languages. */
export default {
  id: 'paths',
  tab: { label: 'Paths', path: '/paths', order: 40, icon: icons.paths },
  routes: [{ path: '/paths', element: <PathsScreen /> }],
} satisfies Feature;
