import type { Feature } from '../../core/feature';
import { icons } from '../../core/icons';
import { SettingsScreen } from './SettingsScreen';

export default {
  id: 'settings',
  tab: { label: 'Settings', path: '/settings', order: 50, icon: icons.settings },
  routes: [
    { path: '/settings', element: <SettingsScreen /> },
    { path: '/settings/:section', element: <SettingsScreen /> },
  ],
} satisfies Feature;
