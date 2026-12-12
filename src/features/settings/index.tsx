import type { Feature } from '../../core/feature';
import { icons } from '../../core/icons';
import { SettingsScreen } from './SettingsScreen';

export default {
  id: 'settings',
  tab: { label: 'Settings', path: '/settings', order: 90, icon: icons.settings, secondary: true },
  routes: [
    { path: '/settings', element: <SettingsScreen /> },
    { path: '/settings/:section', element: <SettingsScreen /> },
  ],
} satisfies Feature;
