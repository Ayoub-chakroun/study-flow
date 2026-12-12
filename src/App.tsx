import { useEffect } from 'react';
import { HashRouter, Navigate, NavLink, Route, Routes, useLocation } from 'react-router';
import { config } from './core/config';
import { Placeholder } from './core/Placeholder';
import { features, mainTabs, toolTabs } from './core/registry';
import { UpdateBanner } from './core/UpdateBanner';
import { useT } from './core/i18n';

/** Starts every new page at the top, like a normal website. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/** The app shell: routes and navigation come from the features in src/features/. */
export default function App() {
  const t = useT();
  const link = (tab: (typeof mainTabs)[number]) => (
    <NavLink key={tab.path} to={tab.path} end={tab.path === '/'} className="nav-link">
      {tab.icon}
      <span>{t(tab.label)}</span>
    </NavLink>
  );
  return (
    <HashRouter>
      <div className="shell">
        <ScrollToTop />
        <UpdateBanner />
        <nav className="nav" aria-label="Main">
          <span className="wordmark">{config.appName}</span>
          {mainTabs.map(link)}
          {toolTabs.length > 0 && <div className="nav-tools">{toolTabs.map(link)}</div>}
        </nav>
        <Routes>
          {features.flatMap((f) =>
            f.routes.map((r) => <Route key={`${f.id}:${r.path}`} path={r.path} element={r.element} />),
          )}
          {/* Old address of the course list, kept so saved links still work. */}
          <Route path="/library" element={<Navigate to="/courses" replace />} />
          <Route path="*" element={<Placeholder title={t('Page not found')} note={t("This page doesn't exist. Pick a tab to keep studying.")} />} />
        </Routes>
      </div>
    </HashRouter>
  );
}
