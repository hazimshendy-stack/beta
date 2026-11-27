import type { UiDictionary } from '../../i18n/types';

interface SourceAttributionProps {
  dict: UiDictionary;
}

export function SourceAttribution({ dict }: SourceAttributionProps) {
  return (
    <div>
      <div>
        <strong>{dict.verse.sourceLabelTitle}:</strong> {dict.verse.sourceName}
      </div>
      <div>{dict.verse.provenanceNote}</div>
    </div>
  );
}
