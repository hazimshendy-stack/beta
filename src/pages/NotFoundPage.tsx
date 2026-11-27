import { Link } from 'react-router-dom';
import { getDictionary } from '../i18n';
import type { LocaleId } from '../types/locale';

interface NotFoundPageProps {
  locale: LocaleId;
}

export function NotFoundPage({ locale }: NotFoundPageProps) {
  const dict = getDictionary(locale);

  return (
    <section className="empty-card">
      <h1 className="empty-title">{dict.notFound.title}</h1>
      <p className="empty-body">{dict.notFound.body}</p>
      <div>
        <Link to={`/${locale}`} className="btn-primary">
          {dict.notFound.backHome}
        </Link>
      </div>
    </section>
  );
}
