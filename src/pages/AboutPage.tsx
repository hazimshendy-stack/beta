import { getDictionary } from '../i18n';
import type { LocaleId } from '../types/locale';

interface AboutPageProps {
  locale: LocaleId;
}

export function AboutPage({ locale }: AboutPageProps) {
  const dict = getDictionary(locale);

  return (
    <>
      <header className="hero-block">
        <h1 className="hero-title">{dict.about.title}</h1>
        <p className="hero-description">{dict.about.subtitle}</p>
      </header>

      <section className="about-section">
        <h2>{dict.about.visionTitle}</h2>
        <p>{dict.about.visionBody}</p>
      </section>

      <section className="about-section">
        <h2>{dict.about.releaseTitle}</h2>
        <p>{dict.about.releaseBody}</p>
      </section>

      <section className="about-section">
        <h2>{dict.about.approvalTitle}</h2>
        <p>{dict.about.approvalBody}</p>
      </section>

      <section className="about-section">
        <h2>{dict.about.boundariesTitle}</h2>
        <ul>
          {dict.about.boundariesItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
