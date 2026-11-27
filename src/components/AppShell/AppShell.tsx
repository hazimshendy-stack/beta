import { useEffect, useState, type ReactNode } from 'react';
import { getLocaleDefinition } from '../../data/locales';
import { getDictionary } from '../../i18n';
import type { LocaleId } from '../../types/locale';
import { Header } from '../Header/Header';
import { Sidebar } from '../Sidebar/Sidebar';

interface AppShellProps {
  locale: LocaleId;
  children: ReactNode;
}

export function AppShell({ locale, children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const localeDef = getLocaleDefinition(locale);
  const dict = getDictionary(locale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = localeDef.direction;
    document.title = `${dict.brandName} | ${dict.releaseBadge}`;
  }, [locale, localeDef.direction, dict.brandName, dict.releaseBadge]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        {dict.nav.skipToContent}
      </a>

      <div
        className={`drawer-backdrop${menuOpen ? ' is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <Sidebar
        locale={locale}
        dict={dict}
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <div className="main-column">
        <Header locale={locale} dict={dict} onOpenMenu={() => setMenuOpen(true)} />
        <main id="main-content" className="main-content">
          {children}
        </main>
      </div>
    </div>
  );
}
