import { Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { UiDictionary } from '../../i18n/types';
import type { LocaleId } from '../../types/locale';
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher';

interface HeaderProps {
  locale: LocaleId;
  dict: UiDictionary;
  onOpenMenu: () => void;
}

export function Header({ locale, dict, onOpenMenu }: HeaderProps) {
  return (
    <header className="top-header">
      <div className="header-start">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMenu}
          aria-label={dict.nav.openMenu}
        >
          <Menu size={18} aria-hidden="true" />
        </button>
        <Link to={`/${locale}`} className="mobile-brand">
          {dict.brandName}
        </Link>
      </div>
      <LanguageSwitcher currentLocale={locale} dict={dict} />
    </header>
  );
}
