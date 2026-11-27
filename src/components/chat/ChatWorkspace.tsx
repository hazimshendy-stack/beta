import {
  ArrowDown,
  Check,
  Copy,
  Menu,
  PanelLeftOpen,
  Share2,
  SquarePen,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { getUiLanguageDirection } from '../../data/localeRegistry';
import { CHAT_UI } from '../../i18n/chatUi';
import type { AnswerBlock, ChatMessage, UiLanguage } from '../../types/domain';
import { AnswerBlocks } from '../answer/AnswerBlocks';
import { MessageComposer } from './MessageComposer';
import type { InspectedSourceTarget } from './SourceDrawer';

interface ChatWorkspaceProps {
  uiLanguage: UiLanguage;
  conversationTitle?: string;
  messages: ChatMessage[];
  isDesktopSidebarOpen: boolean;
  enterToSend: boolean;
  autoScroll: boolean;
  sourceDetailsExpanded: boolean;
  onOpenMobileMenu: () => void;
  onToggleDesktopSidebar: () => void;
  onNewChat: () => void;
  onInspectSource: (target: InspectedSourceTarget) => void;
  onSendMessage: (text: string) => void;
}

function serializeBlocksForCopy(
  blocks: AnswerBlock[],
  uiLanguage: UiLanguage,
  includeSources: boolean
): string {
  const ui = CHAT_UI[uiLanguage];
  return blocks
    .map((b) => {
      if (b.type === 'text') return b.text;
      if (b.type === 'verse') return `${ui.verseRef(b.ayahNumber)}\n${b.arabicText}`;
      if (b.type === 'tafsir') return `${ui.tafsirHeading}\n${b.paragraphs.join('\n\n')}`;
      if (b.type === 'source' && includeSources) return ui.sourceLine(b.workName, b.ayahNumber);
      return '';
    })
    .filter(Boolean)
    .join('\n\n');
}

export function ChatWorkspace({
  uiLanguage,
  conversationTitle,
  messages,
  isDesktopSidebarOpen,
  enterToSend,
  autoScroll,
  sourceDetailsExpanded,
  onOpenMobileMenu,
  onToggleDesktopSidebar,
  onNewChat,
  onInspectSource,
  onSendMessage,
}: ChatWorkspaceProps) {
  const ui = CHAT_UI[uiLanguage];
  const isRtlUi = getUiLanguageDirection(uiLanguage) === 'rtl';
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sharedId, setSharedId] = useState<string | null>(null);
  const [showScrollBottom, setShowScrollBottom] = useState(false);
  const wasNearBottomRef = useRef(true);

  function handleScroll() {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    wasNearBottomRef.current = distanceFromBottom < 120;
    setShowScrollBottom(distanceFromBottom > 240);
  }

  useEffect(() => {
    if (!autoScroll) return;
    const el = scrollContainerRef.current;
    if (!el || !wasNearBottomRef.current) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'auto' });
  }, [messages.length, autoScroll]);

  function scrollToBottom() {
    const el = scrollContainerRef.current;
    if (!el) return;
    wasNearBottomRef.current = true;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }

  async function handleCopy(msg: ChatMessage, includeSources: boolean) {
    const text = msg.answerBlocks
      ? serializeBlocksForCopy(msg.answerBlocks, uiLanguage, includeSources)
      : (msg.text ?? '');
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      if (includeSources) {
        setSharedId(msg.id);
        window.setTimeout(() => setSharedId((prev) => (prev === msg.id ? null : prev)), 1800);
      } else {
        setCopiedId(msg.id);
        window.setTimeout(() => setCopiedId((prev) => (prev === msg.id ? null : prev)), 1800);
      }
    } catch {
      // Clipboard unavailable
    }
  }

  const headerTitle = conversationTitle?.trim() || ui.brandName;

  return (
    <div className="chat-main">
      <header className="chat-header">
        <div className="chat-header-start">
          <button
            type="button"
            className="header-icon-btn mobile-menu-btn"
            onClick={onOpenMobileMenu}
            aria-label={ui.openMenuLabel}
          >
            <Menu size={18} aria-hidden="true" />
          </button>

          {!isDesktopSidebarOpen && (
            <button
              type="button"
              className="header-icon-btn desktop-expand-btn"
              onClick={onToggleDesktopSidebar}
              aria-label={ui.toggleSidebarLabel}
              title={ui.toggleSidebarLabel}
            >
              <PanelLeftOpen size={18} aria-hidden="true" />
            </button>
          )}

          <span
            className={`header-title${!isRtlUi && !conversationTitle ? ' font-display-en' : ''}`}
            dir="auto"
          >
            {headerTitle}
          </span>
        </div>

        <div className="chat-header-end">
          <button
            type="button"
            className={`header-icon-btn header-new-chat-btn${!isDesktopSidebarOpen ? ' show-on-desktop' : ''}`}
            onClick={onNewChat}
            aria-label={ui.newChat}
            title={ui.newChat}
          >
            <SquarePen size={17} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        id="main-content"
        ref={scrollContainerRef}
        className="chat-scroll-area"
        onScroll={handleScroll}
        role="main"
      >
        <div className="chat-column">
          {messages.length === 0 ? (
            <section className="welcome-state" aria-labelledby="welcome-heading">
              {!isRtlUi && (
                <span className="welcome-brand-accent font-display-en">AL-ARQAM</span>
              )}
              <h1 id="welcome-heading" className="welcome-title brand-gradient-text">
                {ui.welcomeTitle}
              </h1>
              <p className="welcome-subtitle">{ui.welcomeSubtitle}</p>
            </section>
          ) : (
            <div className="messages-list" aria-live="polite">
              {messages.map((msg) => {
                if (msg.role === 'user') {
                  return (
                    <div key={msg.id} className="message-row is-user">
                      <div className="user-bubble" dir="auto">
                        {msg.text}
                      </div>
                    </div>
                  );
                }

                const hasSourceBlock = msg.answerBlocks?.some((b) => b.type === 'source') ?? false;

                return (
                  <div key={msg.id} className="message-row is-assistant">
                    <div className="assistant-turn">
                      <div className="assistant-card">
                        {msg.answerBlocks && (
                          <AnswerBlocks
                            blocks={msg.answerBlocks}
                            uiLanguage={uiLanguage}
                            sourceDetailsExpanded={sourceDetailsExpanded}
                            onSelectClarification={(ayah) => {
                              wasNearBottomRef.current = true;
                              onSendMessage(String(ayah));
                            }}
                            onInspectSource={onInspectSource}
                          />
                        )}
                        <div className="assistant-actions">
                          <button
                            type="button"
                            className="copy-btn"
                            onClick={() => void handleCopy(msg, false)}
                            aria-label={ui.copyLabel}
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check size={13} aria-hidden="true" />
                                <span>{ui.copiedLabel}</span>
                              </>
                            ) : (
                              <>
                                <Copy size={13} aria-hidden="true" />
                                <span>{ui.copyLabel}</span>
                              </>
                            )}
                          </button>

                          {hasSourceBlock && (
                            <button
                              type="button"
                              className="copy-btn"
                              onClick={() => void handleCopy(msg, true)}
                              aria-label={ui.copyWithRefLabel}
                            >
                              {sharedId === msg.id ? (
                                <>
                                  <Check size={13} aria-hidden="true" />
                                  <span>{ui.copiedLabel}</span>
                                </>
                              ) : (
                                <>
                                  <Share2 size={13} aria-hidden="true" />
                                  <span>{ui.copyWithRefLabel}</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {showScrollBottom && (
        <button
          type="button"
          className="scroll-bottom-btn"
          onClick={scrollToBottom}
          aria-label={ui.scrollToBottomLabel}
          title={ui.scrollToBottomLabel}
        >
          <ArrowDown size={16} aria-hidden="true" />
        </button>
      )}

      <MessageComposer
        uiLanguage={uiLanguage}
        enterToSend={enterToSend}
        onSend={(text) => {
          wasNearBottomRef.current = true;
          onSendMessage(text);
        }}
      />
    </div>
  );
}
