import type { UiDictionary } from '../../i18n/types';
import type { TranslationStatus as StatusType } from '../../types/content';

interface TranslationStatusProps {
  status: StatusType;
  dict: UiDictionary;
}

export function TranslationStatus({ status, dict }: TranslationStatusProps) {
  let label = dict.status.pendingReviewLabel;
  let note = dict.status.pendingReviewNote;

  if (status === 'source_original') {
    label = dict.status.sourceOriginalLabel;
    note = dict.status.sourceOriginalNote;
  } else if (status === 'owner_approved') {
    label = dict.status.ownerApprovedLabel;
    note = dict.status.ownerApprovedNote;
  }

  return (
    <div>
      <span className="status-badge">{label}</span>
      <div>{note}</div>
    </div>
  );
}
