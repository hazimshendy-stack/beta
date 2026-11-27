import { getDefaultConversationState } from '../engine/answerComposer';
import type { Conversation, UiLanguage } from '../types/domain';

const CONVS_STORAGE_KEY = 'al-arqam.conversations.v1';

interface StoredConversationsPayload {
  version: 1;
  activeConversationId: string | null;
  conversations: Conversation[];
}

function isValidConversation(item: unknown): item is Conversation {
  if (!item || typeof item !== 'object') return false;
  const c = item as Partial<Conversation>;
  return (
    typeof c.id === 'string' &&
    typeof c.title === 'string' &&
    typeof c.createdAt === 'number' &&
    typeof c.updatedAt === 'number' &&
    (c.pinned === undefined || typeof c.pinned === 'boolean') &&
    Array.isArray(c.messages) &&
    Boolean(c.state && typeof c.state === 'object')
  );
}

export function loadConversations(): StoredConversationsPayload {
  try {
    const raw = window.localStorage.getItem(CONVS_STORAGE_KEY);
    if (!raw) {
      return { version: 1, activeConversationId: null, conversations: [] };
    }
    const parsed = JSON.parse(raw) as Partial<StoredConversationsPayload>;
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.conversations)) {
      return { version: 1, activeConversationId: null, conversations: [] };
    }
    const validConvs = parsed.conversations.filter(isValidConversation);
    const activeId =
      typeof parsed.activeConversationId === 'string' &&
      validConvs.some((c) => c.id === parsed.activeConversationId)
        ? parsed.activeConversationId
        : (validConvs[0]?.id ?? null);

    return {
      version: 1,
      activeConversationId: activeId,
      conversations: validConvs,
    };
  } catch {
    return { version: 1, activeConversationId: null, conversations: [] };
  }
}

export function saveConversations(
  conversations: Conversation[],
  activeConversationId: string | null
): void {
  try {
    const payload: StoredConversationsPayload = {
      version: 1,
      activeConversationId,
      conversations,
    };
    window.localStorage.setItem(CONVS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function createNewConversation(uiLanguage: UiLanguage, title = ''): Conversation {
  const now = Date.now();
  const id =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `conv-${now}-${Math.random().toString(36).slice(2, 8)}`;

  return {
    id,
    title,
    createdAt: now,
    updatedAt: now,
    messages: [],
    state: getDefaultConversationState(uiLanguage),
  };
}

export function deriveConversationTitle(firstUserMessage: string, maxLen = 42): string {
  const cleaned = firstUserMessage.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, maxLen - 1).trim()}…`;
}
