import { ArrowUpLeft, ArrowUpRight, BookOpen, Check, Copy, ExternalLink, FileText, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { getUiLanguageDirection } from '../../data/localeRegistry';
import { CHAT_UI } from '../../i18n/chatUi';
import type { AnswerBlock, UiLanguage } from '../../types/domain';
import type { InspectedSourceTarget } from '../chat/SourceDrawer';

interface AnswerBlocksProps {
  blocks: AnswerBlock[];
  uiLanguage: UiLanguage;
  sourceDetailsExpanded?: boolean;
  onSelectClarification: (ayahNumber: number) => void;
  onInspectSource?: (target: InspectedSourceTarget) => void;
}

export function AnswerBlocks({
  blocks,
  uiLanguage,
  sourceDetailsExpanded = false,
  onSelectClarification,
  onInspectSource,
}: AnswerBlocksProps) {
  const ui = CHAT_UI[uiLanguage];
  const uiDir = getUiLanguageDirection(uiLanguage);
  const isRtlUi = uiDir === 'rtl';
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  async function handleCopyBlock(key: string, text: string) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div className="answer-blocks">
      {blocks.map((block, index) => {
        if (block.type === 'text') {
          const paragraphs = block.text.split(/\n{2,}/).filter(Boolean);
          return (
            <div key={`txt-${index}`} className="chat-text-group" dir={block.dir ?? undefined}>
              {paragraphs.map((para, pIdx) => (
                <p key={`txt-p-${pIdx}`} className="chat-text-block">
                  {para}
                </p>
              ))}
            </div>
          );
        }

        if (block.type === 'verse') {
          const blockKey = `verse-${block.verseId}-${index}`;
          const verseCopyText = `${ui.verseRef(block.ayahNumber)}\n${block.arabicText}`;
          const isCopied = copiedKey === blockKey;

          return (
            <section
              key={blockKey}
              className="chat-verse-card"
              aria-label={ui.verseRef(block.ayahNumber)}
            >
              <div className="chat-card-header" dir={uiDir}>
                <div className="chat-card-badge">
                  <BookOpen size={14} aria-hidden="true" />
                  <span>{ui.verseRef(block.ayahNumber)}</span>
                </div>
                <button
                  type="button"
                  className="card-copy-btn"
                  onClick={() => void handleCopyBlock(blockKey, verseCopyText)}
                  aria-label={ui.copyVerseLabel}
                  title={ui.copyVerseLabel}
                >
                  {isCopied ? (
                    <>
                      <Check size={13} aria-hidden="true" />
                      <span>{ui.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>{ui.copyVerseLabel}</span>
                    </>
                  )}
                </button>
              </div>
              <div className="quran-text" lang="ar" dir="rtl">
                {block.arabicText}
              </div>
            </section>
          );
        }

        if (block.type === 'tafsir') {
          const blockKey = `tafsir-${block.verseId}-${index}`;
          const tafsirCopyText = `${ui.tafsirHeading}\n${block.paragraphs.join('\n\n')}`;
          const isCopied = copiedKey === blockKey;

          return (
            <section
              key={blockKey}
              className="chat-tafsir-block"
              aria-label={ui.tafsirHeading}
            >
              <div className="chat-card-header" dir={uiDir}>
                <h3 className="chat-tafsir-heading">
                  <FileText size={14} aria-hidden="true" />
                  <span>{ui.tafsirHeading}</span>
                </h3>
                <button
                  type="button"
                  className="card-copy-btn"
                  onClick={() => void handleCopyBlock(blockKey, tafsirCopyText)}
                  aria-label={ui.copyTafsirLabel}
                  title={ui.copyTafsirLabel}
                >
                  {isCopied ? (
                    <>
                      <Check size={13} aria-hidden="true" />
                      <span>{ui.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>{ui.copyTafsirLabel}</span>
                    </>
                  )}
                </button>
              </div>
              <div className="chat-tafsir-body" dir={block.dir} lang={block.locale}>
                {block.paragraphs.map((p, pIdx) => (
                  <p key={`p-${pIdx}`} className="tafsir-paragraph">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          );
        }

        if (block.type === 'source') {
          const blockKey = `src-${block.verseId}-${index}`;
          const sourceText = ui.sourceLine(block.workName, block.ayahNumber);
          const isCopied = copiedKey === blockKey;

          return (
            <div key={blockKey} className="chat-source-wrap" dir={uiDir}>
              <div className="chat-source-line">
                <button
                  type="button"
                  className="chat-source-inspect-btn"
                  onClick={() =>
                    onInspectSource?.({
                      verseId: block.verseId,
                      ayahNumber: block.ayahNumber,
                      workName: block.workName,
                    })
                  }
                  title={ui.inspectSourceLabel}
                >
                  <span className="chat-source-text" dir="auto">
                    {sourceText}
                  </span>
                  <ExternalLink size={12} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="source-copy-btn"
                  onClick={() => void handleCopyBlock(blockKey, sourceText)}
                  aria-label={ui.copyReferenceLabel}
                  title={ui.copyReferenceLabel}
                >
                  {isCopied ? (
                    <Check size={12} aria-hidden="true" />
                  ) : (
                    <Copy size={12} aria-hidden="true" />
                  )}
                </button>
              </div>
              {sourceDetailsExpanded && (
                <div className="chat-source-expanded-note">
                  <ShieldCheck size={13} aria-hidden="true" />
                  <span>{ui.sourceVerifiedNote}</span>
                </div>
              )}
            </div>
          );
        }

        if (block.type === 'clarification') {
          return (
            <div key={`clar-${index}`} className="clarification-list">
              {block.candidates.map((cand) => (
                <button
                  key={cand.verseId}
                  type="button"
                  className="clarification-btn"
                  onClick={() => onSelectClarification(cand.ayahNumber)}
                >
                  <div className="clarification-top" dir={uiDir}>
                    <span className="clarification-ref">
                      {ui.clarificationOptionPrefix(cand.ayahNumber)}
                    </span>
                    {isRtlUi ? (
                      <ArrowUpLeft size={14} className="clarification-arrow" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight size={14} className="clarification-arrow" aria-hidden="true" />
                    )}
                  </div>
                  <span className="quran-text-compact" lang="ar" dir="rtl">
                    {cand.arabicText}
                  </span>
                </button>
              ))}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
