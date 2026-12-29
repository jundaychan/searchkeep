/**
 * Locale state for the dashboard overlay i18n pack.
 * Kept isolated under src/i18n/ to avoid upstream merge conflicts.
 */

export type Locale = 'en' | 'zh-CN';

export const LOCALE_STORAGE_KEY = 'searchkeep.locale';

type LocaleListener = (locale: Locale) => void;
const listeners = new Set<LocaleListener>();

function isLocale(value: unknown): value is Locale {
  return value === 'en' || value === 'zh-CN';
}

export function detectBrowserLocale(navLanguage?: string): Locale {
  const lang = navLanguage ?? (typeof navigator !== 'undefined' ? navigator.language : '');
  return /^zh\b/i.test(lang.trim()) ? 'zh-CN' : 'en';
}

export function readStoredLocale(): Locale | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(LOCALE_STORAGE_KEY);
    return isLocale(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function writeStoredLocale(locale: Locale): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Storage unavailable (private browsing or restricted environment).
  }
}

export function applyDocumentLang(locale: Locale): void {
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.lang = locale;
  }
}

function resolveInitialLocale(): Locale {
  return readStoredLocale() ?? detectBrowserLocale();
}

class I18nState {
  locale = $state<Locale>(resolveInitialLocale());

  get isZh(): boolean {
    return this.locale === 'zh-CN';
  }

  setLocale(next: Locale): void {
    if (!isLocale(next)) return;
    const changed = this.locale !== next;
    this.locale = next;
    writeStoredLocale(next);
    applyDocumentLang(next);
    if (changed) {
      for (const fn of listeners) fn(next);
    }
  }

  toggleLocale(): void {
    this.setLocale(this.locale === 'zh-CN' ? 'en' : 'zh-CN');
  }
}

export const i18n = new I18nState();

export function subscribeLocale(listener: LocaleListener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
