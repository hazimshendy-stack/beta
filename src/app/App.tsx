import { useEffect, useState } from 'react';
import { ChatSidebar } from '../components/chat/ChatSidebar';
import { ChatWorkspace } from '../components/chat/ChatWorkspace';
import { SettingsModal } from '../components/chat/SettingsModal';
import { SourceDrawer, type InspectedSourceTarget } from '../components/chat/SourceDrawer';
import { getUiLanguageDirection, isValidUiLanguage } from '../data/localeRegistry';
import { processUserMessage } from '../engine/chatEngine';
import { CHAT_UI } from '../i18n/chatUi';
import {
  createNewConversation,
  deriveConversationTitle,
  loadConversations,
  saveConversations,
} from '../storage/conversations';
import {
  loadAppSettings,
  loadSavedUiLanguage,
  saveAppSettings,
  saveUiLanguage,
  type AppSettings,
} from '../storage/preferences';
import type { ChatMessage, Conversation, UiLanguage } from '../types/domain';

function makeMessageId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function detectInitialLanguage(): UiLanguage {
  const saved = loadSavedUiLanguage();
  if (saved) return saved;
  if (typeof navigator !== 'undefined' && navigator.language) {
    const short = navigator.language.split('-')[0]?.toLowerCase() ?? '';
    if (isValidUiLanguage(short)) {
      return short;
    }
  }
  return 'ar';
}

export function App() {
  const [uiLanguage, setUiLanguage] = useState<UiLanguage>(() => detectInitialLanguage());
  const [settings, setSettings] = useState<AppSettings>(() => loadAppSettings());
  const [conversations, setConversations] = useState<Conversation[]>(
    () => loadConversations().conversations
  );
  const [activeConversationId, setActiveConversationId] = useState<string | null>(
    () => loadConversations().activeConversationId
  );

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [inspectedSource, setInspectedSource] = useState<InspectedSourceTarget | null>(null);

  const ui = CHAT_UI[uiLanguage];

  useEffect(() => {
    document.documentElement.lang = uiLanguage;
    document.documentElement.dir = getUiLanguageDirection(uiLanguage);
    document.title = ui.brandName;
  }, [uiLanguage, ui.brandName]);

  useEffect(() => {
    const root = document.documentElement;
    const applyTheme = () => {
      const resolved =
        settings.theme === 'system'
          ? window.matchMedia('(prefers-color-scheme: light)').matches
            ? 'light'
            : 'dark'
          : settings.theme;
      root.dataset.theme = resolved;
    };

    applyTheme();
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const listener = () => {
      if (settings.theme === 'system') applyTheme();
    };
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [settings.theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.gradient = settings.gradientIntensity;
    root.dataset.textSize = settings.uiTextSize;
    root.dataset.density = settings.density;
    root.dataset.width = settings.contentWidth;
    root.dataset.quranSize = settings.quranSize;
    root.dataset.reducedMotion = settings.reducedMotion ? 'true' : 'false';
    root.dataset.highContrast = settings.highContrast ? 'true' : 'false';
    saveAppSettings(settings);
  }, [settings]);

  useEffect(() => {
    saveConversations(conversations, activeConversationId);
  }, [conversations, activeConversationId]);

  const activeConversation =
    conversations.find((c) => c.id === activeConversationId) ?? null;

  function handleSelectLanguage(nextLang: UiLanguage) {
    saveUiLanguage(nextLang);
    setUiLanguage(nextLang);
  }

  function handleUpdateSettings(patch: Partial<AppSettings>) {
    setSettings((prev) => ({ ...prev, ...patch }));
  }

  function handleNewChat() {
    const fresh = createNewConversation(uiLanguage);
    setConversations((prev) => [fresh, ...prev]);
    setActiveConversationId(fresh.id);
  }

  function handleSelectChat(id: string) {
    setActiveConversationId(id);
  }

  function handleTogglePinChat(id: string) {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c))
    );
  }

  function handleRenameChat(id: string, nextTitle: string) {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: nextTitle, updatedAt: Date.now() } : c))
    );
  }

  function handleDeleteChat(id: string) {
    setConversations((prev) => {
      const remaining = prev.filter((c) => c.id !== id);
      if (activeConversationId === id) {
        setActiveConversationId(remaining[0]?.id ?? null);
      }
      return remaining;
    });
  }

  function handleConfirmClearAll() {
    setConversations([]);
    setActiveConversationId(null);
    setConfirmClearOpen(false);
  }

  function handleExportChats() {
    try {
      const payload = JSON.stringify({ exportedAt: new Date().toISOString(), conversations }, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `al-arqam-conversations-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // Export unavailable
    }
  }

  function handleSendMessage(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const targetConv = activeConversation ?? createNewConversation(uiLanguage);
    const userMsg: ChatMessage = {
      id: makeMessageId('usr'),
      role: 'user',
      createdAt: Date.now(),
      text: trimmed,
    };

    const engineResult = processUserMessage(trimmed, targetConv.state, uiLanguage);
    const assistantMsg: ChatMessage = {
      id: makeMessageId('ast'),
      role: 'assistant',
      createdAt: Date.now(),
      answerBlocks: engineResult.answerBlocks,
    };

    const updatedConv: Conversation = {
      ...targetConv,
      title: targetConv.title || deriveConversationTitle(trimmed),
      updatedAt: Date.now(),
      messages: [...targetConv.messages, userMsg, assistantMsg],
      state: engineResult.nextState,
    };

    setConversations((prev) => {
      const exists = prev.some((c) => c.id === updatedConv.id);
      if (exists) {
        return prev.map((c) => (c.id === updatedConv.id ? updatedConv : c));
      }
      return [updatedConv, ...prev];
    });
    setActiveConversationId(updatedConv.id);
  }

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        {ui.skipToContent}
      </a>

      <div
        className={`drawer-backdrop${mobileSidebarOpen ? ' is-open' : ''}`}
        onClick={() => setMobileSidebarOpen(false)}
        aria-hidden="true"
      />

      <ChatSidebar
        uiLanguage={uiLanguage}
        conversations={conversations}
        activeConversationId={activeConversation?.id ?? null}
        isMobileOpen={mobileSidebarOpen}
        isDesktopOpen={desktopSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onToggleDesktop={() => setDesktopSidebarOpen((prev) => !prev)}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onTogglePinChat={handleTogglePinChat}
        onRenameChat={handleRenameChat}
        onDeleteChat={handleDeleteChat}
        onRequestClearAll={() => setConfirmClearOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <ChatWorkspace
        uiLanguage={uiLanguage}
        conversationTitle={activeConversation?.title}
        messages={activeConversation?.messages ?? []}
        isDesktopSidebarOpen={desktopSidebarOpen}
        enterToSend={settings.enterToSend}
        autoScroll={settings.autoScroll}
        sourceDetailsExpanded={settings.sourceDetailsExpanded}
        onOpenMobileMenu={() => setMobileSidebarOpen(true)}
        onToggleDesktopSidebar={() => setDesktopSidebarOpen((prev) => !prev)}
        onNewChat={handleNewChat}
        onInspectSource={setInspectedSource}
        onSendMessage={handleSendMessage}
      />

      <SettingsModal
        isOpen={settingsOpen}
        uiLanguage={uiLanguage}
        settings={settings}
        conversationCount={conversations.length}
        onClose={() => setSettingsOpen(false)}
        onChangeLanguage={handleSelectLanguage}
        onUpdateSettings={handleUpdateSettings}
        onExportChats={handleExportChats}
        onRequestClearAll={() => setConfirmClearOpen(true)}
      />

      {confirmClearOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-clear-title"
          onClick={() => setConfirmClearOpen(false)}
        >
          <div className="confirm-modal-panel" onClick={(e) => e.stopPropagation()}>
            <h2 id="confirm-clear-title" className="modal-title">
              {ui.confirmClearAllTitle}
            </h2>
            <p className="modal-description">{ui.confirmClearAllBody}</p>
            <div className="confirm-modal-actions">
              <button
                type="button"
                className="btn-modal-cancel"
                onClick={() => setConfirmClearOpen(false)}
              >
                {ui.confirmCancel}
              </button>
              <button
                type="button"
                className="btn-modal-danger"
                onClick={handleConfirmClearAll}
              >
                {ui.confirmYes}
              </button>
            </div>
          </div>
        </div>
      )}

      <SourceDrawer
        uiLanguage={uiLanguage}
        target={inspectedSource}
        onClose={() => setInspectedSource(null)}
      />
    </div>
  );
}
