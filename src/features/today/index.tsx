import type { Feature } from '../../core/feature';
import { icons } from '../../core/icons';
import { Placeholder } from '../../core/Placeholder';

export default {
  id: 'today',
  tab: { label: 'Today', path: '/', order: 10, icon: icons.today },
  routes: [{ path: '/', element: <Placeholder title="Today" note="Your due flashcards and exam countdowns will show up here once reviews are built (M2)." /> }],
} satisfies Feature;
