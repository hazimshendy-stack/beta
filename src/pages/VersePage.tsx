import { Link, useNavigate, useParams } from 'react-router-dom';
import { VerseReader } from '../components/VerseReader/VerseReader';
import { getVerseByAyah } from '../data/verses';
import { getDictionary } from '../i18n';
import type { LocaleId } from '../types/locale';
import { NotFoundPage } from './NotFoundPage';

interface VersePageProps {
  locale: LocaleId;
}

export function VersePage({ locale }: VersePageProps) {
  const { ayah } = useParams<{ ayah: string }>();
  const navigate = useNavigate();
  const dict = getDictionary(locale);

  const ayahNumber = Number(ayah);
  const verse = getVerseByAyah(ayahNumber);

  if (!verse) {
    return <NotFoundPage locale={locale} />;
  }

  const prevAyah = verse.ayahNumber > 1 ? verse.ayahNumber - 1 : null;
  const nextAyah = verse.ayahNumber < 5 ? verse.ayahNumber + 1 : null;

  return (
    <>
      <div className="verse-nav-bar">
        <Link to={`/${locale}`} className="btn-secondary">
          {dict.verse.backToWorkspace}
        </Link>
        <div className="chips-row">
          <button
            type="button"
            className="btn-secondary"
            disabled={prevAyah === null}
            onClick={() => prevAyah && navigate(`/${locale}/quran/1/${prevAyah}`)}
          >
            {dict.verse.previousAyah}
          </button>
          <button
            type="button"
            className="btn-secondary"
            disabled={nextAyah === null}
            onClick={() => nextAyah && navigate(`/${locale}/quran/1/${nextAyah}`)}
          >
            {dict.verse.nextAyah}
          </button>
        </div>
      </div>

      <VerseReader verse={verse} locale={locale} dict={dict} />
    </>
  );
}
