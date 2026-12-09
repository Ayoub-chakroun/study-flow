import type { Feature } from '../../core/feature';
import { icons } from '../../core/icons';
import { Placeholder } from '../../core/Placeholder';

export default {
  id: 'search',
  tab: { label: 'Search', path: '/search', order: 40, icon: icons.search },
  routes: [{ path: '/search', element: <Placeholder title="Search" note="Search across every lesson and flashcard is coming in M3." /> }],
} satisfies Feature;
