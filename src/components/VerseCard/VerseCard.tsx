import { Link } from 'react-router-dom';
import type { UiDictionary } from '../../i18n/types';
import type { VerseRecord } from '../../types/content';
import type { LocaleId } from '../../types/locale';

interface VerseCardProps {
  verse: VerseRecord;
  locale: LocaleId;
  dict: UiDictionary;
}

export function VerseCard({ verse, locale, dict }: VerseCardProps) {
  return (
    <Link to={`/${locale}/quran/1/${verse.ayahNumber}`} className="browse-card">
      <div className="browse-card-top">
        <span>
          {dict.verse.surahLabel} — {dict.verse.ayahLabel} {verse.ayahNumber} ({dict.verse.referencePrefix}
          {verse.ayahNumber})
        </span>
        <span>{dict.verse.openDetail}</span>
      </div>
      <div className="quran-text-compact" lang="ar" dir="rtl">
        {verse.textUthmaniAr}
      </div>
    </Link>
  );
}
