import { BookOpen, Info, Search, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { VERSES } from '../../data/verses';
import type { UiDictionary } from '../../i18n/types';
import type { LocaleId } from '../../types/locale';

interface SidebarProps {
  locale: LocaleId;
  dict: UiDictionary;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ locale, dict, isOpen, onClose }: SidebarProps) {
  return (
    <aside className={`sidebar${isOpen ? ' is-open' : ''}`} aria-label={dict.brandName}>
      <div className="sidebar-brand">
        <div className="brand-row">
          <NavLink to={`/${locale}`} className="brand-wordmark" onClick={onClose}>
            {dict.brandName}
          </NavLink>
          <span className="release-pill">{dict.releaseBadge}</span>
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={onClose}
            aria-label={dict.nav.closeMenu}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <p className="brand-subtitle">{dict.brandSubtitle}</p>
      </div>

      <nav className="sidebar-nav" aria-label={dict.nav.home}>
        <NavLink
          to={`/${locale}`}
          end
          className={({ isActive }) => `nav-item${isActive ? ' is-active' : ''}`}
          onClick={onClose}
        >
          <Search size={17} aria-hidden="true" />
          <span>{dict.nav.home}</span>
        </NavLink>
        <NavLink
          to={`/${locale}/about`}
          className={({ isActive }) => `nav-item${isActive ? ' is-active' : ''}`}
          onClick={onClose}
        >
          <Info size={17} aria-hidden="true" />
          <span>{dict.nav.about}</span>
        </NavLink>
      </nav>

      <div>
        <div className="sidebar-section-label">{dict.nav.verses}</div>
        <div className="sidebar-verses">
          {VERSES.map((verse) => (
            <NavLink
              key={verse.id}
              to={`/${locale}/quran/1/${verse.ayahNumber}`}
              className={({ isActive }) => `sidebar-verse-link${isActive ? ' is-active' : ''}`}
              onClick={onClose}
            >
              <span>
                {dict.verse.surahLabel} ({verse.ayahNumber})
              </span>
              <BookOpen size={14} aria-hidden="true" />
            </NavLink>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">{dict.footer.localOnlyNotice}</div>
    </aside>
  );
}
