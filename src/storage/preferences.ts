import { isValidUiLanguage } from '../data/localeRegistry';
import type { UiLanguage } from '../types/domain';

const PREFS_STORAGE_KEY = 'al-arqam.preferences.v1';
const SETTINGS_STORAGE_KEY = 'al-arqam.settings.v1';

interface StoredPreferences {
  version: 1;
  uiLanguage: UiLanguage;
}

export type ThemePreference = 'dark' | 'light' | 'system';
export type GradientIntensity = 'subtle' | 'standard' | 'bold';
export type UiTextSize = 'small' | 'default' | 'large';
export type ChatDensity = 'comfortable' | 'compact';
export type ContentWidth = 'focused' | 'wide';
export type QuranTextSize = 'default' | 'large' | 'xlarge';

export interface AppSettings {
  theme: ThemePreference;
  gradientIntensity: GradientIntensity;
  uiTextSize: UiTextSize;
  density: ChatDensity;
  contentWidth: ContentWidth;
  enterToSend: boolean;
  autoScroll: boolean;
  quranSize: QuranTextSize;
  sourceDetailsExpanded: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  theme: 'dark',
  gradientIntensity: 'standard',
  uiTextSize: 'default',
  density: 'comfortable',
  contentWidth: 'focused',
  enterToSend: true,
  autoScroll: true,
  quranSize: 'default',
  sourceDetailsExpanded: false,
  reducedMotion: false,
  highContrast: false,
};

export function loadSavedUiLanguage(): UiLanguage | null {
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredPreferences>;
    if (parsed && parsed.version === 1 && isValidUiLanguage(parsed.uiLanguage)) {
      return parsed.uiLanguage;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveUiLanguage(lang: UiLanguage): void {
  try {
    const payload: StoredPreferences = { version: 1, uiLanguage: lang };
    window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadAppSettings(): AppSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_APP_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<AppSettings> | null;
    if (!parsed || typeof parsed !== 'object') {
      return { ...DEFAULT_APP_SETTINGS };
    }
    return {
      theme:
        parsed.theme === 'dark' || parsed.theme === 'light' || parsed.theme === 'system'
          ? parsed.theme
          : DEFAULT_APP_SETTINGS.theme,
      gradientIntensity:
        parsed.gradientIntensity === 'subtle' ||
        parsed.gradientIntensity === 'standard' ||
        parsed.gradientIntensity === 'bold'
          ? parsed.gradientIntensity
          : DEFAULT_APP_SETTINGS.gradientIntensity,
      uiTextSize:
        parsed.uiTextSize === 'small' ||
        parsed.uiTextSize === 'default' ||
        parsed.uiTextSize === 'large'
          ? parsed.uiTextSize
          : DEFAULT_APP_SETTINGS.uiTextSize,
      density:
        parsed.density === 'comfortable' || parsed.density === 'compact'
          ? parsed.density
          : DEFAULT_APP_SETTINGS.density,
      contentWidth:
        parsed.contentWidth === 'focused' || parsed.contentWidth === 'wide'
          ? parsed.contentWidth
          : DEFAULT_APP_SETTINGS.contentWidth,
      enterToSend:
        typeof parsed.enterToSend === 'boolean'
          ? parsed.enterToSend
          : DEFAULT_APP_SETTINGS.enterToSend,
      autoScroll:
        typeof parsed.autoScroll === 'boolean'
          ? parsed.autoScroll
          : DEFAULT_APP_SETTINGS.autoScroll,
      quranSize:
        parsed.quranSize === 'default' ||
        parsed.quranSize === 'large' ||
        parsed.quranSize === 'xlarge'
          ? parsed.quranSize
          : DEFAULT_APP_SETTINGS.quranSize,
      sourceDetailsExpanded:
        typeof parsed.sourceDetailsExpanded === 'boolean'
          ? parsed.sourceDetailsExpanded
          : DEFAULT_APP_SETTINGS.sourceDetailsExpanded,
      reducedMotion:
        typeof parsed.reducedMotion === 'boolean'
          ? parsed.reducedMotion
          : DEFAULT_APP_SETTINGS.reducedMotion,
      highContrast:
        typeof parsed.highContrast === 'boolean'
          ? parsed.highContrast
          : DEFAULT_APP_SETTINGS.highContrast,
    };
  } catch {
    return { ...DEFAULT_APP_SETTINGS };
  }
}

export function saveAppSettings(settings: AppSettings): void {
  try {
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
