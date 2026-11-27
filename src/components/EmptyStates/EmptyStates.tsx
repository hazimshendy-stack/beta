import type { UiDictionary } from '../../i18n/types';
import type { LookupOutcome } from '../../lookup/types';
import type { VerseRecord } from '../../types/content';

interface EmptyStatesProps {
  outcome: Exclude<LookupOutcome, { kind: 'match' }>;
  dict: UiDictionary;
  onSelectCandidate: (verse: VerseRecord) => void;
  onSelectExample: (query: string) => void;
}

export function EmptyStates({
  outcome,
  dict,
  onSelectCandidate,
  onSelectExample,
}: EmptyStatesProps) {
  if (outcome.kind === 'ambiguous') {
    return (
      <section className="empty-card" role="status">
        <h2 className="empty-title">{dict.emptyStates.ambiguousTitle}</h2>
        <p className="empty-body">{dict.emptyStates.ambiguousBody}</p>
        <div className="browse-list">
          {outcome.candidates.map((verse) => (
            <button
              key={verse.id}
              type="button"
              className="browse-card"
              onClick={() => onSelectCandidate(verse)}
            >
              <div className="browse-card-top">
                <span>
                  {dict.verse.surahLabel} — {dict.verse.ayahLabel} {verse.ayahNumber} (1:{verse.ayahNumber})
                </span>
              </div>
              <div className="quran-text-compact" lang="ar" dir="rtl">
                {verse.textUthmaniAr}
              </div>
            </button>
          ))}
        </div>
      </section>
    );
  }

  let title = dict.emptyStates.noMatchTitle;
  let body = dict.emptyStates.noMatchBody;

  if (outcome.kind === 'outside_dataset') {
    title = dict.emptyStates.outsideDatasetTitle;
    body = dict.emptyStates.outsideDatasetBody;
  } else if (outcome.kind === 'malformed_reference') {
    title = dict.emptyStates.malformedTitle;
    body = dict.emptyStates.malformedBody;
  }

  return (
    <section className="empty-card" role="status">
      <h2 className="empty-title">{title}</h2>
      <p className="empty-body">{body}</p>
      <div className="chips-section">
        <span className="section-sub">{dict.emptyStates.supportedExamplesLabel}</span>
        <div className="chips-row">
          {dict.emptyStates.supportedExamples.map((example) => (
            <button
              key={example}
              type="button"
              className="chip-btn"
              onClick={() => onSelectExample(example)}
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
