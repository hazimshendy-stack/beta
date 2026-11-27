import { Link } from 'react-router-dom';
import { getLocaleDefinition } from '../../data/locales';
import { getTafsirRendering } from '../../data/translations';
import type { UiDictionary } from '../../i18n/types';
import type { VerseRecord } from '../../types/content';
import type { LocaleId } from '../../types/locale';
import { SourceAttribution } from '../SourceAttribution/SourceAttribution';
import { TranslationStatus } from '../TranslationStatus/TranslationStatus';

interface VerseReaderProps {
  verse: VerseRecord;
  locale: LocaleId;
  dict: UiDictionary;
  showDetailLink?: boolean;
}

export function VerseReader({
  verse,
  locale,
  dict,
  showDetailLink = false,
}: VerseReaderProps) {
  const localeDef = getLocaleDefinition(locale);
  const rendering = getTafsirRendering(locale, verse.id);

  return (
    <article className="verse-panel" aria-labelledby={`verse-title-${verse.id}`}>
      <header className="verse-panel-header">
        <h2 id={`verse-title-${verse.id}`} className="verse-ref-title">
          {dict.verse.surahLabel} — {dict.verse.ayahLabel} {verse.ayahNumber} ({dict.verse.referencePrefix}
          {verse.ayahNumber})
        </h2>
        {showDetailLink && (
          <Link to={`/${locale}/quran/1/${verse.ayahNumber}`} className="btn-secondary">
            {dict.verse.openDetail}
          </Link>
        )}
      </header>

      <div className="ayah-box">
        <div className="quran-text" lang="ar" dir="rtl">
          {verse.textUthmaniAr}
        </div>
      </div>

      {localeDef.isDialect && (
        <div className="dialect-notice">
          <strong>{dict.verse.dialectBadge}:</strong> {dict.verse.dialectNotice}
        </div>
      )}

      <section className="tafsir-body" aria-label={dict.verse.tafsirHeading}>
        <h3 className="tafsir-heading">{dict.verse.tafsirHeading}</h3>
        {rendering.status === 'pending_review' ? (
          <p className="tafsir-paragraph">{dict.status.pendingReviewNote}</p>
        ) : (
          rendering.paragraphs.map((paragraph, index) => (
            <p key={`${verse.id}-${locale}-p-${index}`} className="tafsir-paragraph">
              {paragraph}
            </p>
          ))
        )}
      </section>

      <footer className="meta-box">
        <TranslationStatus status={rendering.status} dict={dict} />
        <SourceAttribution dict={dict} />
      </footer>
    </article>
  );
}
