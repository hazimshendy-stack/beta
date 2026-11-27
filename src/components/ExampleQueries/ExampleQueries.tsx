import type { UiDictionary } from '../../i18n/types';

interface ExampleQueriesProps {
  dict: UiDictionary;
  onSelectQuery: (query: string) => void;
}

export function ExampleQueries({ dict, onSelectQuery }: ExampleQueriesProps) {
  return (
    <section className="chips-section" aria-label={dict.home.examplesHeading}>
      <h2 className="section-heading">{dict.home.examplesHeading}</h2>
      <div className="chips-row">
        {dict.home.exampleQueries.map((example) => (
          <button
            key={example.ayah}
            type="button"
            className="chip-btn"
            onClick={() => onSelectQuery(example.query)}
          >
            {example.label}
          </button>
        ))}
      </div>
    </section>
  );
}
