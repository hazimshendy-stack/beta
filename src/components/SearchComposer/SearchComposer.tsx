import type { FormEvent } from 'react';
import type { UiDictionary } from '../../i18n/types';

interface SearchComposerProps {
  value: string;
  onChange: (nextValue: string) => void;
  onSubmit: (query: string) => void;
  onClear: () => void;
  dict: UiDictionary;
}

export function SearchComposer({
  value,
  onChange,
  onSubmit,
  onClear,
  dict,
}: SearchComposerProps) {
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit(value);
  }

  return (
    <form className="composer-form" onSubmit={handleSubmit} role="search">
      <div className="composer-input-row">
        <label htmlFor="al-arqam-search" className="sr-only">
          {dict.home.searchPlaceholder}
        </label>
        <input
          id="al-arqam-search"
          type="search"
          className="composer-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={dict.home.searchPlaceholder}
          autoComplete="off"
        />
      </div>
      <div className="composer-actions">
        {value.trim().length > 0 && (
          <button type="button" className="btn-secondary" onClick={onClear}>
            {dict.home.clearButton}
          </button>
        )}
        <button type="submit" className="btn-primary">
          {dict.home.searchButton}
        </button>
      </div>
    </form>
  );
}
