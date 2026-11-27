import { useLocation, useNavigate } from 'react-router-dom';
import { LOCALES } from '../../data/locales';
import type { LocaleId } from '../../types/locale';
import type { UiDictionary } from '../../i18n/types';

interface LanguageSwitcherProps {
  currentLocale: LocaleId;
  dict: UiDictionary;
}

export function LanguageSwitcher({ currentLocale, dict }: LanguageSwitcherProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const standardArabic = LOCALES.filter((l) => l.group === 'arabic_standard');
  const arabicDialects = LOCALES.filter((l) => l.group === 'arabic_dialect');
  const international = LOCALES.filter((l) => l.group === 'international');

  function handleChange(nextLocale: string) {
    const segments = location.pathname.split('/').filter(Boolean);
    const rest = segments.slice(1).join('/');
    const targetPath = rest ? `/${nextLocale}/${rest}` : `/${nextLocale}`;
    navigate(`${targetPath}${location.search}`);
  }

  return (
    <div className="locale-switcher">
      <label htmlFor="locale-select" className="sr-only">
        {dict.nav.localeSelectorLabel}
      </label>
      <select
        id="locale-select"
        className="locale-select"
        value={currentLocale}
        onChange={(e) => handleChange(e.target.value)}
        aria-label={dict.nav.localeSelectorLabel}
      >
        <optgroup label={dict.nav.arabicGroupLabel}>
          {standardArabic.map((loc) => (
            <option key={loc.id} value={loc.id}>
              {loc.nativeLabel}
            </option>
          ))}
        </optgroup>
        <optgroup label={dict.nav.dialectGroupLabel}>
          {arabicDialects.map((loc) => (
            <option key={loc.id} value={loc.id}>
              {loc.nativeLabel}
            </option>
          ))}
        </optgroup>
        <optgroup label={dict.nav.internationalGroupLabel}>
          {international.map((loc) => (
            <option key={loc.id} value={loc.id}>
              {loc.nativeLabel}
            </option>
          ))}
        </optgroup>
      </select>
    </div>
  );
}
