import {
  Accessibility,
  BookOpen,
  Database,
  Download,
  Globe,
  Info,
  MessageSquare,
  Palette,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { UI_LANGUAGES } from '../../data/localeRegistry';
import { CHAT_UI } from '../../i18n/chatUi';
import type {
  AppSettings,
  ChatDensity,
  ContentWidth,
  GradientIntensity,
  QuranTextSize,
  ThemePreference,
  UiTextSize,
} from '../../storage/preferences';
import type { UiLanguage } from '../../types/domain';

type SettingsSectionId =
  | 'general'
  | 'appearance'
  | 'chat'
  | 'quran'
  | 'accessibility'
  | 'data'
  | 'about';

interface SettingsModalProps {
  isOpen: boolean;
  uiLanguage: UiLanguage;
  settings: AppSettings;
  conversationCount: number;
  onClose: () => void;
  onChangeLanguage: (lang: UiLanguage) => void;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onExportChats: () => void;
  onRequestClearAll: () => void;
}

export function SettingsModal({
  isOpen,
  uiLanguage,
  settings,
  conversationCount,
  onClose,
  onChangeLanguage,
  onUpdateSettings,
  onExportChats,
  onRequestClearAll,
}: SettingsModalProps) {
  const ui = CHAT_UI[uiLanguage];
  const [activeTab, setActiveTab] = useState<SettingsSectionId>('general');

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navItems: { id: SettingsSectionId; label: string; icon: typeof Globe }[] = [
    { id: 'general', label: ui.settingsTabGeneral, icon: Globe },
    { id: 'appearance', label: ui.settingsTabAppearance, icon: Palette },
    { id: 'chat', label: ui.settingsTabChat, icon: MessageSquare },
    { id: 'quran', label: ui.settingsTabQuran, icon: BookOpen },
    { id: 'accessibility', label: ui.settingsTabAccessibility, icon: Accessibility },
    { id: 'data', label: ui.settingsTabData, icon: Database },
    { id: 'about', label: ui.settingsTabAbout, icon: Info },
  ];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={onClose}
    >
      <div className="settings-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header settings-modal-header">
          <div className="modal-title-wrap">
            <SlidersHorizontal size={18} className="modal-title-icon" aria-hidden="true" />
            <h2 id="settings-modal-title" className="modal-title">
              {ui.settingsTitle}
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

        <div className="settings-body">
          <nav className="settings-nav" aria-label={ui.settingsTitle}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`settings-nav-btn${active ? ' is-active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="settings-content">
            {activeTab === 'general' && (
              <div className="settings-group">
                <div className="settings-row">
                  <div className="settings-row-info">
                    <label htmlFor="settings-lang-select" className="settings-label">
                      {ui.languageSettingLabel}
                    </label>
                    <p className="settings-desc">{ui.languageSettingDesc}</p>
                  </div>
                  <select
                    id="settings-lang-select"
                    className="settings-select"
                    value={uiLanguage}
                    onChange={(e) => onChangeLanguage(e.target.value as UiLanguage)}
                  >
                    {UI_LANGUAGES.map((lang) => (
                      <option key={lang.id} value={lang.id}>
                        {lang.nativeLabel}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="settings-group">
                <div className="settings-row">
                  <div className="settings-row-info">
                    <span className="settings-label">{ui.themeLabel}</span>
                  </div>
                  <div className="segmented-control" role="group" aria-label={ui.themeLabel}>
                    {(['dark', 'light', 'system'] as ThemePreference[]).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`segmented-btn${settings.theme === opt ? ' is-active' : ''}`}
                        onClick={() => onUpdateSettings({ theme: opt })}
                      >
                        {opt === 'dark'
                          ? ui.themeDark
                          : opt === 'light'
                            ? ui.themeLight
                            : ui.themeSystem}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="settings-row">
                  <div className="settings-row-info">
                    <span className="settings-label">{ui.gradientLabel}</span>
                  </div>
                  <div className="segmented-control" role="group" aria-label={ui.gradientLabel}>
                    {(['subtle', 'standard', 'bold'] as GradientIntensity[]).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`segmented-btn${settings.gradientIntensity === opt ? ' is-active' : ''}`}
                        onClick={() => onUpdateSettings({ gradientIntensity: opt })}
                      >
                        {opt === 'subtle'
                          ? ui.gradientSubtle
                          : opt === 'standard'
                            ? ui.gradientStandard
                            : ui.gradientBold}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="settings-row">
                  <div className="settings-row-info">
                    <span className="settings-label">{ui.textSizeLabel}</span>
                  </div>
                  <div className="segmented-control" role="group" aria-label={ui.textSizeLabel}>
                    {(['small', 'default', 'large'] as UiTextSize[]).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`segmented-btn${settings.uiTextSize === opt ? ' is-active' : ''}`}
                        onClick={() => onUpdateSettings({ uiTextSize: opt })}
                      >
                        {opt === 'small'
                          ? ui.sizeSmall
                          : opt === 'default'
                            ? ui.sizeDefault
                            : ui.sizeLarge}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="settings-row">
                  <div className="settings-row-info">
                    <span className="settings-label">{ui.densityLabel}</span>
                  </div>
                  <div className="segmented-control" role="group" aria-label={ui.densityLabel}>
                    {(['comfortable', 'compact'] as ChatDensity[]).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`segmented-btn${settings.density === opt ? ' is-active' : ''}`}
                        onClick={() => onUpdateSettings({ density: opt })}
                      >
                        {opt === 'comfortable' ? ui.densityComfortable : ui.densityCompact}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="settings-row">
                  <div className="settings-row-info">
                    <span className="settings-label">{ui.contentWidthLabel}</span>
                  </div>
                  <div className="segmented-control" role="group" aria-label={ui.contentWidthLabel}>
                    {(['focused', 'wide'] as ContentWidth[]).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`segmented-btn${settings.contentWidth === opt ? ' is-active' : ''}`}
                        onClick={() => onUpdateSettings({ contentWidth: opt })}
                      >
                        {opt === 'focused' ? ui.widthFocused : ui.widthWide}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'chat' && (
              <div className="settings-group">
                <div className="settings-row">
                  <div className="settings-row-info">
                    <span className="settings-label">{ui.enterToSendLabel}</span>
                    <p className="settings-desc">{ui.enterToSendDesc}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.enterToSend}
                    className={`toggle-switch${settings.enterToSend ? ' is-on' : ''}`}
                    onClick={() => onUpdateSettings({ enterToSend: !settings.enterToSend })}
                  >
                    <span className="toggle-thumb" />
                  </button>
                </div>

                <div className="settings-row">
                  <div className="settings-row-info">
                    <span className="settings-label">{ui.autoScrollLabel}</span>
                    <p className="settings-desc">{ui.autoScrollDesc}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.autoScroll}
                    className={`toggle-switch${settings.autoScroll ? ' is-on' : ''}`}
                    onClick={() => onUpdateSettings({ autoScroll: !settings.autoScroll })}
                  >
                    <span className="toggle-thumb" />
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'quran' && (
              <div className="settings-group">
                <div className="settings-row">
                  <div className="settings-row-info">
                    <span className="settings-label">{ui.quranSizeLabel}</span>
                  </div>
                  <div className="segmented-control" role="group" aria-label={ui.quranSizeLabel}>
                    {(['default', 'large', 'xlarge'] as QuranTextSize[]).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`segmented-btn${settings.quranSize === opt ? ' is-active' : ''}`}
                        onClick={() => onUpdateSettings({ quranSize: opt })}
                      >
                        {opt === 'default'
                          ? ui.sizeDefault
                          : opt === 'large'
                            ? ui.sizeLarge
                            : ui.sizeXLarge}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="settings-row">
                  <div className="settings-row-info">
                    <span className="settings-label">{ui.sourceExpandedLabel}</span>
                    <p className="settings-desc">{ui.sourceExpandedDesc}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.sourceDetailsExpanded}
                    className={`toggle-switch${settings.sourceDetailsExpanded ? ' is-on' : ''}`}
                    onClick={() =>
                      onUpdateSettings({ sourceDetailsExpanded: !settings.sourceDetailsExpanded })
                    }
                  >
                    <span className="toggle-thumb" />
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'accessibility' && (
              <div className="settings-group">
                <div className="settings-row">
                  <div className="settings-row-info">
                    <span className="settings-label">{ui.reducedMotionLabel}</span>
                    <p className="settings-desc">{ui.reducedMotionDesc}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.reducedMotion}
                    className={`toggle-switch${settings.reducedMotion ? ' is-on' : ''}`}
                    onClick={() => onUpdateSettings({ reducedMotion: !settings.reducedMotion })}
                  >
                    <span className="toggle-thumb" />
                  </button>
                </div>

                <div className="settings-row">
                  <div className="settings-row-info">
                    <span className="settings-label">{ui.highContrastLabel}</span>
                    <p className="settings-desc">{ui.highContrastDesc}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.highContrast}
                    className={`toggle-switch${settings.highContrast ? ' is-on' : ''}`}
                    onClick={() => onUpdateSettings({ highContrast: !settings.highContrast })}
                  >
                    <span className="toggle-thumb" />
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'data' && (
              <div className="settings-group">
                <div className="settings-row">
                  <div className="settings-row-info">
                    <span className="settings-label">{ui.exportChatsLabel}</span>
                    <p className="settings-desc">{ui.exportChatsDesc}</p>
                  </div>
                  <button
                    type="button"
                    className="settings-action-btn"
                    onClick={onExportChats}
                    disabled={conversationCount === 0}
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>{ui.exportChatsButton}</span>
                  </button>
                </div>

                <div className="settings-row">
                  <div className="settings-row-info">
                    <span className="settings-label">{ui.clearAllChats}</span>
                    <p className="settings-desc">{ui.clearAllDataDesc}</p>
                  </div>
                  <button
                    type="button"
                    className="settings-danger-btn"
                    onClick={onRequestClearAll}
                    disabled={conversationCount === 0}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    <span>{ui.clearAllChats}</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'about' && (
              <div className="settings-group">
                <div className="settings-about-card">
                  <div className="settings-about-header">
                    <span className="settings-about-title">{ui.brandName}</span>
                    <span className="settings-version-pill">
                      {ui.aboutVersionLabel}: 0.1.4
                    </span>
                  </div>
                  <p className="settings-desc">{ui.aboutDescription}</p>
                  <p className="settings-desc">{ui.aboutPrivacySummary}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
