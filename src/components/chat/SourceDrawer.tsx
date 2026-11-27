import { BookOpen, Check, Copy, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { QURAN_VERSE_MAP, getStoredTafsir } from '../../data/knowledgeBase';
import { CHAT_UI } from '../../i18n/chatUi';
import type { UiLanguage, VerseId } from '../../types/domain';

export interface InspectedSourceTarget {
  verseId: VerseId;
  ayahNumber: number;
  workName: string;
}

interface SourceDrawerProps {
  uiLanguage: UiLanguage;
  target: InspectedSourceTarget | null;
  onClose: () => void;
}

export function SourceDrawer({ uiLanguage, target, onClose }: SourceDrawerProps) {
  const ui = CHAT_UI[uiLanguage];
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!target) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [target, onClose]);

  if (!target) return null;

  const verse = QURAN_VERSE_MAP[target.verseId];
  const originalArabicTafsir = getStoredTafsir(target.verseId, 'ar');

  async function handleCopyReference() {
    if (!target || !verse) return;
    const text = [
      ui.sourceLine(target.workName, target.ayahNumber),
      verse.arabicText,
      ...(originalArabicTafsir?.paragraphs ?? []),
    ].join('\n\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="source-drawer-title"
      onClick={onClose}
    >
      <div className="source-drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-wrap">
            <BookOpen size={18} className="modal-title-icon" aria-hidden="true" />
            <h2 id="source-drawer-title" className="modal-title">
              {ui.sourceDrawerTitle}
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label={ui.closeMenuLabel}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="source-meta-grid">
          <div className="source-meta-item">
            <span className="source-meta-label">{ui.sourceWorkLabel}</span>
            <span className="source-meta-value" dir="auto">
              {target.workName}
            </span>
          </div>
          <div className="source-meta-item">
            <span className="source-meta-label">{ui.sourceReferenceLabel}</span>
            <span className="source-meta-value">{ui.verseRef(target.ayahNumber)}</span>
          </div>
        </div>

        {verse && (
          <section className="source-section">
            <h3 className="source-section-title">{ui.sourceOriginalVerseLabel}</h3>
            <div className="quran-text-compact source-verse-box" lang="ar" dir="rtl">
              {verse.arabicText}
            </div>
          </section>
        )}

        {originalArabicTafsir && (
          <section className="source-section">
            <h3 className="source-section-title">{ui.sourceOriginalArabicLabel}</h3>
            <div className="source-arabic-body" lang="ar" dir="rtl">
              {originalArabicTafsir.paragraphs.map((para, idx) => (
                <p key={idx} className="tafsir-paragraph">
                  {para}
                </p>
              ))}
            </div>
          </section>
        )}

        <div className="source-verified-footer">
          <div className="source-verified-badge">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>{ui.sourceVerifiedNote}</span>
          </div>
          <button
            type="button"
            className="scope-ask-btn"
            onClick={() => void handleCopyReference()}
          >
            {copied ? (
              <>
                <Check size={13} aria-hidden="true" />
                <span>{ui.copiedLabel}</span>
              </>
            ) : (
              <>
                <Copy size={13} aria-hidden="true" />
                <span>{ui.copyReferenceLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
