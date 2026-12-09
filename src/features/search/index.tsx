import type { Feature } from '../../core/feature';
import { Placeholder } from '../../core/Placeholder';

export default {
  id: 'search',
  tab: { label: 'Search', path: '/search', order: 40 },
  routes: [{ path: '/search', element: <Placeholder title="Search" note="Search arrives in M3." /> }],
} satisfies Feature;
