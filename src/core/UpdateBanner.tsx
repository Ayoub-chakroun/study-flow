import { useRegisterSW } from 'virtual:pwa-register/react';
import { useT } from './i18n';

const HOUR = 60 * 60 * 1000;

/** Tells you when a newer version of the app is ready, and lets you switch to it. */
export function UpdateBanner() {
  const t = useT();
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, registration) {
      if (!registration) return;
      const check = () => registration.update().catch(() => {});
      setInterval(check, HOUR);
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
    },
  });
  if (!needRefresh) return null;
  return (
    <div className="update-banner" role="status">
      <span>{t('A new version is ready.')}</span>
      <button type="button" onClick={() => updateServiceWorker(true)}>{t('Update now')}</button>
    </div>
  );
}
