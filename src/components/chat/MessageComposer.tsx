import { ArrowUp } from 'lucide-react';
import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { CHAT_UI } from '../../i18n/chatUi';
import type { UiLanguage } from '../../types/domain';

interface MessageComposerProps {
  uiLanguage: UiLanguage;
  enterToSend: boolean;
  onSend: (text: string) => void;
}

export function MessageComposer({
  uiLanguage,
  enterToSend,
  onSend,
}: MessageComposerProps) {
  const ui = CHAT_UI[uiLanguage];
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const justSubmittedRef = useRef(false);

  const canSend = text.trim().length > 0;

  function adjustHeight() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  }

  function submitCurrent() {
    const trimmed = text.trim();
    if (!trimmed) return;
    justSubmittedRef.current = true;
    onSend(trimmed);
    setText('');
    if (textareaRef.current) {
      textareaRef.current.value = '';
      textareaRef.current.style.height = 'auto';
    }
    window.setTimeout(() => {
      justSubmittedRef.current = false;
    }, 50);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    submitCurrent();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (enterToSend && e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitCurrent();
      return;
    }
    if (!enterToSend && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      submitCurrent();
    }
  }

  return (
    <div className="composer-dock">
      <div className="composer-inner">
        <form className="composer-form" onSubmit={handleSubmit}>
          <label htmlFor="chat-composer-input" className="sr-only">
            {ui.composerPlaceholder}
          </label>
          <div className="composer-input-row">
            <textarea
              ref={textareaRef}
              id="chat-composer-input"
              className="composer-textarea"
              rows={1}
              value={text}
              onChange={(e) => {
                if (justSubmittedRef.current && e.target.value === '\n') {
                  setText('');
                  return;
                }
                justSubmittedRef.current = false;
                setText(e.target.value);
                adjustHeight();
              }}
              onKeyDown={handleKeyDown}
              placeholder={ui.composerPlaceholder}
            />
            <button
              type="submit"
              className="send-btn"
              disabled={!canSend}
              aria-label={ui.sendLabel}
              title={ui.sendLabel}
            >
              <ArrowUp size={18} strokeWidth={2.25} aria-hidden="true" />
            </button>
          </div>
        </form>
        <p className="composer-disclaimer">{ui.composerDisclaimer}</p>
      </div>
    </div>
  );
}
