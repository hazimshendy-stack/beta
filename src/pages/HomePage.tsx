import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EmptyStates } from '../components/EmptyStates/EmptyStates';
import { ExampleQueries } from '../components/ExampleQueries/ExampleQueries';
import { SearchComposer } from '../components/SearchComposer/SearchComposer';
import { VerseCard } from '../components/VerseCard/VerseCard';
import { VerseReader } from '../components/VerseReader/VerseReader';
import { VERSES } from '../data/verses';
import { getDictionary } from '../i18n';
import { matchVerse } from '../lookup/matchVerse';
import type { LookupOutcome } from '../lookup/types';
import type { VerseRecord } from '../types/content';
import type { LocaleId } from '../types/locale';

interface HomePageProps {
  locale: LocaleId;
}

export function HomePage({ locale }: HomePageProps) {
  const dict = getDictionary(locale);
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  const [inputValue, setInputValue] = useState(urlQuery);

  useEffect(() => {
    setInputValue(urlQuery);
  }, [urlQuery]);

  const outcome: LookupOutcome | null = urlQuery.trim() ? matchVerse(urlQuery) : null;

  function runSearch(query: string) {
    const trimmed = query.trim();
    if (!trimmed) {
      setSearchParams({});
      return;
    }
    setInputValue(trimmed);
    setSearchParams({ q: trimmed });
  }

  function handleClear() {
    setInputValue('');
    setSearchParams({});
  }

  function handleSelectCandidate(verse: VerseRecord) {
    runSearch(`1:${verse.ayahNumber}`);
  }

  return (
    <>
      <section className="hero-block">
        <h1 className="hero-title">{dict.home.heroTitle}</h1>
        <p className="hero-description">{dict.home.heroDescription}</p>
        <div className="scope-banner">{dict.home.scopeNotice}</div>
      </section>

      <SearchComposer
        value={inputValue}
        onChange={setInputValue}
        onSubmit={runSearch}
        onClear={handleClear}
        dict={dict}
      />

      <ExampleQueries dict={dict} onSelectQuery={runSearch} />

      {outcome && outcome.kind === 'match' && (
        <VerseReader verse={outcome.verse} locale={locale} dict={dict} showDetailLink />
      )}

      {outcome && outcome.kind !== 'match' && (
        <EmptyStates
          outcome={outcome}
          dict={dict}
          onSelectCandidate={handleSelectCandidate}
          onSelectExample={runSearch}
        />
      )}

      <section className="chips-section" aria-label={dict.home.browseHeading}>
        <h2 className="section-heading">{dict.home.browseHeading}</h2>
        <p className="section-sub">{dict.home.browseDescription}</p>
        <div className="browse-list">
          {VERSES.map((verse) => (
            <VerseCard key={verse.id} verse={verse} locale={locale} dict={dict} />
          ))}
        </div>
      </section>
    </>
  );
}
