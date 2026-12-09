import type { Feature } from '../../core/feature';
import { Placeholder } from '../../core/Placeholder';

export default {
  id: 'today',
  tab: { label: 'Today', path: '/', order: 10 },
  routes: [{ path: '/', element: <Placeholder title="Today" note="Reviews and exam countdowns arrive in M2." /> }],
} satisfies Feature;
