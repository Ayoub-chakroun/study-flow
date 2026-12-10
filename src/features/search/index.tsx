import type { Feature } from '../../core/feature';
import { icons } from '../../core/icons';
import { SearchScreen } from './SearchScreen';

export default {
  id: 'search',
  tab: { label: 'Search', path: '/search', order: 40, icon: icons.search },
  routes: [{ path: '/search', element: <SearchScreen /> }],
} satisfies Feature;
