import {
  Check,
  MessageSquare,
  PanelLeftClose,
  Pencil,
  Pin,
  PinOff,
  Search,
  Settings,
  SquarePen,
  Trash2,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { getUiLanguageDirection } from '../../data/localeRegistry';
import { CHAT_UI } from '../../i18n/chatUi';
import type { Conversation, UiLanguage } from '../../types/domain';

interface ChatSidebarProps {
  uiLanguage: UiLanguage;
  conversations: Conversation[];
  activeConversationId: string | null;
  isMobileOpen: boolean;
  isDesktopOpen: boolean;
  onCloseMobile: () => void;
  onToggleDesktop: () => void;
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
  onTogglePinChat: (id: string) => void;
  onRenameChat: (id: string, nextTitle: string) => void;
  onDeleteChat: (id: string) => void;
  onRequestClearAll: () => void;
  onOpenSettings: () => void;
}

function isToday(ts: number): boolean {
  const now = new Date();
  const target = new Date(ts);
  return (
    now.getFullYear() === target.getFullYear() &&
    now.getMonth() === target.getMonth() &&
    now.getDate() === target.getDate()
  );
}

export function ChatSidebar({
  uiLanguage,
  conversations,
  activeConversationId,
  isMobileOpen,
  isDesktopOpen,
  onCloseMobile,
  onToggleDesktop,
  onNewChat,
  onSelectChat,
  onTogglePinChat,
  onRenameChat,
  onDeleteChat,
  onRequestClearAll,
  onOpenSettings,
}: ChatSidebarProps) {
  const ui = CHAT_UI[uiLanguage];
  const isLatinUi = getUiLanguageDirection(uiLanguage) === 'ltr';
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filteredConversations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter((conv) => {
      const titleMatch = (conv.title || ui.untitledChat).toLowerCase().includes(q);
      if (titleMatch) return true;
      return conv.messages.some((m) => m.text?.toLowerCase().includes(q));
    });
  }, [conversations, searchQuery, ui.untitledChat]);

  const grouped = useMemo(() => {
    const pinned: Conversation[] = [];
    const today: Conversation[] = [];
    const earlier: Conversation[] = [];

    for (const conv of filteredConversations) {
      if (conv.pinned) {
        pinned.push(conv);
      } else if (isToday(conv.updatedAt)) {
        today.push(conv);
      } else {
        earlier.push(conv);
      }
    }
    return { pinned, today, earlier };
  }, [filteredConversations]);

  function startRename(conv: Conversation) {
    setEditingId(conv.id);
    setEditTitle(conv.title || ui.untitledChat);
    setConfirmDeleteId(null);
  }

  function submitRename(id: string) {
    const trimmed = editTitle.trim();
    if (trimmed) {
      onRenameChat(id, trimmed);
    }
    setEditingId(null);
  }

  function renderConversationItem(conv: Conversation) {
    const isActive = conv.id === activeConversationId;
    const isEditing = editingId === conv.id;
    const isConfirmingDelete = confirmDeleteId === conv.id;

    return (
      <li key={conv.id} className={`conv-item${isActive ? ' is-active' : ''}`}>
        {isEditing ? (
          <div className="conv-edit-row">
            <input
              type="text"
              className="conv-edit-input"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') submitRename(conv.id);
                if (e.key === 'Escape') setEditingId(null);
              }}
              autoFocus
            />
            <button
              type="button"
              className="icon-btn"
              onClick={() => submitRename(conv.id)}
              aria-label={ui.confirmYes}
            >
              <Check size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setEditingId(null)}
              aria-label={ui.confirmCancel}
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        ) : isConfirmingDelete ? (
          <div className="conv-confirm-row">
            <span className="conv-confirm-text">{ui.confirmDeleteChat}</span>
            <div className="conv-confirm-actions">
              <button
                type="button"
                className="btn-inline-confirm"
                onClick={() => {
                  onDeleteChat(conv.id);
                  setConfirmDeleteId(null);
                }}
              >
                {ui.confirmYes}
              </button>
              <button
                type="button"
                className="btn-inline-cancel"
                onClick={() => setConfirmDeleteId(null)}
              >
                {ui.confirmCancel}
              </button>
            </div>
          </div>
        ) : (
          <div className="conv-row">
            <button
              type="button"
              className="conv-select-btn"
              onClick={() => {
                onSelectChat(conv.id);
                onCloseMobile();
              }}
            >
              <MessageSquare size={14} className="conv-item-icon" aria-hidden="true" />
              <span className="conv-title-text" dir="auto">
                {conv.title || ui.untitledChat}
              </span>
            </button>
            <div className="conv-item-actions">
              <button
                type="button"
                className="icon-btn"
                onClick={() => onTogglePinChat(conv.id)}
                aria-label={conv.pinned ? ui.unpinChat : ui.pinChat}
                title={conv.pinned ? ui.unpinChat : ui.pinChat}
              >
                {conv.pinned ? (
                  <PinOff size={13} aria-hidden="true" />
                ) : (
                  <Pin size={13} aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => startRename(conv)}
                aria-label={ui.renameChat}
                title={ui.renameChat}
              >
                <Pencil size={13} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setConfirmDeleteId(conv.id)}
                aria-label={ui.deleteChat}
                title={ui.deleteChat}
              >
                <Trash2 size={13} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </li>
    );
  }

  const sidebarClasses = [
    'sidebar',
    isMobileOpen ? 'is-mobile-open' : '',
    !isDesktopOpen ? 'is-desktop-collapsed' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <aside className={sidebarClasses} aria-label={ui.brandName}>
      <div className="sidebar-top">
        <div className="brand-row">
          <div className="brand-identity">
            <span className={`brand-wordmark${isLatinUi ? ' font-display-en' : ''}`}>
              {ui.brandName}
            </span>
          </div>
          <div className="brand-row-actions">
            <button
              type="button"
              className="icon-btn desktop-collapse-btn"
              onClick={onToggleDesktop}
              aria-label={ui.toggleSidebarLabel}
              title={ui.toggleSidebarLabel}
            >
              <PanelLeftClose size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn mobile-close-btn"
              onClick={onCloseMobile}
              aria-label={ui.closeMenuLabel}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <button
          type="button"
          className="new-chat-btn"
          onClick={() => {
            onNewChat();
            onCloseMobile();
          }}
        >
          <SquarePen size={16} aria-hidden="true" />
          <span>{ui.newChat}</span>
        </button>

        {conversations.length > 0 && (
          <div className="sidebar-search-wrap">
            <Search size={14} className="sidebar-search-icon" aria-hidden="true" />
            <input
              type="search"
              className="sidebar-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.searchChatsPlaceholder}
              aria-label={ui.searchChatsPlaceholder}
            />
          </div>
        )}
      </div>

      <div className="sidebar-history">
        {conversations.length === 0 ? (
          <p className="empty-history-text">{ui.emptyHistory}</p>
        ) : filteredConversations.length === 0 ? (
          <p className="empty-history-text">{ui.noSearchResults}</p>
        ) : (
          <div className="sidebar-groups">
            {grouped.pinned.length > 0 && (
              <div className="sidebar-group">
                <div className="sidebar-section-label">{ui.pinnedSectionLabel}</div>
                <ul className="conv-list">{grouped.pinned.map(renderConversationItem)}</ul>
              </div>
            )}
            {grouped.today.length > 0 && (
              <div className="sidebar-group">
                <div className="sidebar-section-label">{ui.todaySectionLabel}</div>
                <ul className="conv-list">{grouped.today.map(renderConversationItem)}</ul>
              </div>
            )}
            {grouped.earlier.length > 0 && (
              <div className="sidebar-group">
                <div className="sidebar-section-label">{ui.earlierSectionLabel}</div>
                <ul className="conv-list">{grouped.earlier.map(renderConversationItem)}</ul>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="sidebar-footer">
        <button
          type="button"
          className="sidebar-utility-btn"
          onClick={() => {
            onOpenSettings();
            onCloseMobile();
          }}
        >
          <Settings size={15} aria-hidden="true" />
          <span>{ui.settingsLabel}</span>
        </button>

        {conversations.length > 0 && (
          <button
            type="button"
            className="sidebar-danger-btn"
            onClick={() => {
              onRequestClearAll();
              onCloseMobile();
            }}
          >
            <Trash2 size={15} aria-hidden="true" />
            <span>{ui.clearAllChats}</span>
          </button>
        )}

        <p className="privacy-footnote">{ui.localPrivacyNote}</p>
      </div>
    </aside>
  );
}
