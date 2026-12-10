import type { Feature } from '../../core/feature';
import { icons } from '../../core/icons';
import { TodayScreen } from './TodayScreen';

export default {
  id: 'today',
  tab: { label: 'Today', path: '/', order: 10, icon: icons.today },
  routes: [{ path: '/', element: <TodayScreen /> }],
} satisfies Feature;
