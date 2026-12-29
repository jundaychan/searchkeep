/**
 * Reactive DOM Overlay Translation Engine for Searchkeep dashboard.
 *
 * - Observes DOM mutations via MutationObserver.
 * - Caches original English text & attributes in WeakMaps for 100% lossless
 *   round-trip restoration when switching back to 'en'.
 * - Strictly skips code/input/protected zones and real business data cells
 *   (search queries, URL paths, domains, emails, reviews, app/site identifiers).
 */

import { isProtectedValue, translateText, type TranslateOptions } from './dictionary';
import { applyDocumentLang, i18n, subscribeLocale, type Locale } from './state.svelte';

const TRANSLATABLE_ATTRS = ['placeholder', 'title', 'aria-label'] as const;
type TranslatableAttr = (typeof TRANSLATABLE_ATTRS)[number];

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'KBD', 'SAMP', 'INPUT', 'TEXTAREA', 'DATALIST', 'NOSCRIPT', 'CANVAS', 'SVG']);

/** Tables whose first body column holds raw user data (queries, search terms, versions, referrers, etc.). */
const FIRST_COL_DATA_TABLES = new Set([
  'Search performance by query',
  'Gainers',
  'Losers',
  'Quick wins',
  'CTR anomalies',
  'Google Play search terms',
  'Referrers',
  'Stability by app version',
  'Numbers per app version',
  'Numbers per device',
  'Numbers per os version',
  'Subscriptions per product',
]);

/** Elements inside a table cell that still contain UI copy even inside a data column (e.g. "new"/"lost"/"Your site" pills). */
function isUiBadgeInsideDataCell(el: Element | null): boolean {
  if (!el) return false;
  return Boolean(el.closest('.pill, .kind'));
}

function getAttr(el: Element, name: string): string | null {
  return typeof el.getAttribute === 'function' ? el.getAttribute(name) : null;
}

function hasClass(el: Element, cls: string): boolean {
  return Boolean(el.classList && typeof el.classList.contains === 'function' && el.classList.contains(cls));
}

function closestMatch(el: Element | null, selector: string): Element | null {
  if (!el || typeof el.closest !== 'function') return null;
  try {
    return el.closest(selector);
  } catch {
    return null;
  }
}

/**
 * Determines whether a DOM text node sits inside a protected or business-data container
 * that must never be translated.
 */
export function isProtectedTextNode(node: Text, origAttrMap?: WeakMap<Element, Partial<Record<TranslatableAttr, string>>>): boolean {
  const parent = node.parentElement;
  if (!parent) return true;

  // Walk up ancestors for hard-protected tags and [data-no-i18n].
  let cur: Element | null = parent;
  while (cur) {
    if (SKIP_TAGS.has(cur.tagName.toUpperCase())) return true;
    if (typeof cur.hasAttribute === 'function' && cur.hasAttribute('data-no-i18n')) return true;
    cur = cur.parentElement;
  }

  // Known business-data elements across Searchkeep views.
  if (closestMatch(parent, '.path, .email, .domain, .host, .q, .issue-head h3, .reviews .title, .reviews .body, .low .chip')) {
    return true;
  }

  // Site/App switcher & manager identifiers (skip user-defined names/IDs unless empty-state copy).
  const switcherName = closestMatch(parent, '.switcher .names .name, .switcher .names .id, .sites .who .names, .apps .who .names');
  if (switcherName) {
    const raw = (node.nodeValue ?? '').trim();
    if (raw !== 'No app configured' && raw !== 'No site configured') return true;
  }

  // Table cell protection for raw data columns.
  const cell = closestMatch(parent, 'tbody td, tbody th');
  if (cell && !isUiBadgeInsideDataCell(parent)) {
    const table = closestMatch(cell, 'table');
    if (table) {
      const origLabel = origAttrMap?.get(table)?.['aria-label'] ?? getAttr(table, 'aria-label') ?? '';
      const row = cell.parentElement;
      const isFirstCell = Boolean(row && row.firstElementChild === cell);
      if (isFirstCell && FIRST_COL_DATA_TABLES.has(origLabel)) {
        return true;
      }
      // Referrers table: first cell's .truncate is the referrer domain/app/utm.
      if (origLabel === 'Referrers' && hasClass(parent, 'truncate')) {
        return true;
      }
      // Sync tasks: second column is site/app ID.
      if (origLabel === 'Sync tasks' && row && row.children[1] === cell) {
        return true;
      }
      // Recent sync runs: last column is dynamic server message.
      if (origLabel === 'Recent sync runs' && row && row.lastElementChild === cell) {
        return true;
      }
    }
  }

  return false;
}

/** Determines whether an element itself should be skipped for attribute translation. */
function isProtectedElementForAttrs(el: Element): boolean {
  let cur: Element | null = el;
  while (cur) {
    const tag = cur.tagName.toUpperCase();
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'DATALIST') return true;
    if (typeof cur.hasAttribute === 'function' && cur.hasAttribute('data-no-i18n')) return true;
    cur = cur.parentElement;
  }
  return false;
}

/** Infers UI context for ambiguous short labels (e.g. "Appearance" in dimension selector vs Settings). */
function inferContext(
  el: Element | null,
  origAttrMap: WeakMap<Element, Partial<Record<TranslatableAttr, string>>>,
): TranslateOptions['context'] {
  if (!el) return 'default';
  if (closestMatch(el, '.pill')) return 'pill';
  const radioGroup = closestMatch(el, '[role="radiogroup"]');
  if (radioGroup) {
    const label = origAttrMap.get(radioGroup)?.['aria-label'] ?? getAttr(radioGroup, 'aria-label') ?? '';
    if (label === 'Group by') return 'dimension';
  }
  if (closestMatch(el, 'thead th')) {
    const table = closestMatch(el, 'table');
    const label = table ? (origAttrMap.get(table)?.['aria-label'] ?? getAttr(table, 'aria-label') ?? '') : '';
    if (label.startsWith('Search performance')) return 'dimension';
  }
  return 'default';
}

export interface OverlayController {
  apply(locale: Locale): void;
  disconnect(): void;
}

export interface OverlayEnv {
  doc?: Document;
  root?: Element;
  MutationObserverCtor?: typeof MutationObserver;
  getLocale?: () => Locale;
  subscribe?: (fn: (locale: Locale) => void) => () => void;
}

/**
 * Creates and starts an overlay translator instance.
 * Accepts optional `env` overrides for zero-dependency unit testing.
 */
export function createOverlay(env: OverlayEnv = {}): OverlayController {
  const doc = env.doc ?? document;
  const root = env.root ?? doc.body ?? doc.documentElement;
  const Observer = env.MutationObserverCtor ?? (typeof MutationObserver !== 'undefined' ? MutationObserver : undefined);
  const getLocale = env.getLocale ?? (() => i18n.locale);
  const subscribe = env.subscribe ?? subscribeLocale;

  const origText = new WeakMap<Text, string>();
  const appliedText = new WeakMap<Text, string>();
  const trackedText = new Set<Text>();

  const origAttrs = new WeakMap<Element, Partial<Record<TranslatableAttr, string>>>();
  const appliedAttrs = new WeakMap<Element, Partial<Record<TranslatableAttr, string>>>();
  const trackedElements = new Set<Element>();

  let origTitle: string | null = null;
  let appliedTitle: string | null = null;
  let applying = false;

  function translateTextNode(node: Text): void {
    const current = node.nodeValue ?? '';
    if (!current.trim()) return;
    if (isProtectedTextNode(node, origAttrs)) return;

    const prevApplied = appliedText.get(node);
    let source: string;
    if (prevApplied !== undefined && current === prevApplied) {
      source = origText.get(node) ?? current;
    } else {
      source = current;
      origText.set(node, source);
    }

    const ctx = inferContext(node.parentElement, origAttrs);
    const next = translateText(source, { context: ctx });
    if (next !== source) {
      trackedText.add(node);
      if (current !== next) {
        node.nodeValue = next;
      }
      appliedText.set(node, next);
    } else {
      appliedText.delete(node);
    }
  }

  function restoreTextNode(node: Text): void {
    const source = origText.get(node);
    const prevApplied = appliedText.get(node);
    if (source !== undefined && prevApplied !== undefined && node.nodeValue === prevApplied) {
      node.nodeValue = source;
    }
    appliedText.delete(node);
  }

  function translateElementAttrs(el: Element): void {
    if (isProtectedElementForAttrs(el)) return;
    let origRec = origAttrs.get(el);
    let appRec = appliedAttrs.get(el);

    for (const attr of TRANSLATABLE_ATTRS) {
      const current = getAttr(el, attr);
      if (!current || !current.trim() || isProtectedValue(current)) continue;
      // Avoid translating dynamic user-email titles in Shell.
      if (attr === 'title' && hasClass(el, 'email')) continue;

      let source: string;
      if (appRec && appRec[attr] !== undefined && current === appRec[attr]) {
        source = origRec?.[attr] ?? current;
      } else {
        source = current;
        if (!origRec) {
          origRec = {};
          origAttrs.set(el, origRec);
        }
        origRec[attr] = source;
      }

      const next = translateText(source);
      if (next !== source) {
        if (!appRec) {
          appRec = {};
          appliedAttrs.set(el, appRec);
        }
        trackedElements.add(el);
        if (current !== next) {
          el.setAttribute(attr, next);
        }
        appRec[attr] = next;
      } else if (appRec) {
        delete appRec[attr];
      }
    }
  }

  function restoreElementAttrs(el: Element): void {
    const origRec = origAttrs.get(el);
    const appRec = appliedAttrs.get(el);
    if (!origRec || !appRec) return;
    for (const attr of TRANSLATABLE_ATTRS) {
      const prevApplied = appRec[attr];
      const source = origRec[attr];
      if (prevApplied !== undefined && source !== undefined && getAttr(el, attr) === prevApplied) {
        el.setAttribute(attr, source);
      }
      delete appRec[attr];
    }
  }

  function translateDocumentTitle(): void {
    const current = doc.title ?? '';
    if (!current) return;
    let source: string;
    if (appliedTitle !== null && current === appliedTitle) {
      source = origTitle ?? current;
    } else {
      source = current;
      origTitle = source;
    }
    const next = translateText(source);
    if (next !== source) {
      if (current !== next) doc.title = next;
      appliedTitle = next;
    } else {
      appliedTitle = null;
    }
  }

  function restoreDocumentTitle(): void {
    if (origTitle !== null && appliedTitle !== null && doc.title === appliedTitle) {
      doc.title = origTitle;
    }
    appliedTitle = null;
  }

  function walkTranslate(node: Node): void {
    if (node.nodeType === 3) {
      translateTextNode(node as Text);
      return;
    }
    if (node.nodeType !== 1) return;
    const el = node as Element;
    if (isProtectedElementForAttrs(el)) return;
    translateElementAttrs(el);
    if (SKIP_TAGS.has(el.tagName.toUpperCase())) return;
    for (const child of Array.from(el.childNodes)) {
      walkTranslate(child);
    }
  }

  function apply(locale: Locale): void {
    applying = true;
    try {
      if (doc.documentElement) doc.documentElement.lang = locale;
      if (locale === 'zh-CN') {
        translateDocumentTitle();
        if (root) walkTranslate(root);
      } else {
        restoreDocumentTitle();
        for (const t of trackedText) {
          restoreTextNode(t);
        }
        trackedText.clear();
        for (const el of trackedElements) {
          restoreElementAttrs(el);
        }
        trackedElements.clear();
      }
    } finally {
      applying = false;
    }
  }

  let bodyObserver: MutationObserver | null = null;
  let headObserver: MutationObserver | null = null;

  if (Observer && root) {
    bodyObserver = new Observer((mutations) => {
      if (applying || getLocale() !== 'zh-CN') return;
      applying = true;
      try {
        for (const m of mutations) {
          if (m.type === 'characterData' && m.target.nodeType === 3) {
            translateTextNode(m.target as Text);
          } else if (m.type === 'attributes' && m.target.nodeType === 1) {
            translateElementAttrs(m.target as Element);
          } else if (m.type === 'childList') {
            for (const added of Array.from(m.addedNodes)) {
              walkTranslate(added);
            }
          }
        }
      } finally {
        applying = false;
      }
    });
    bodyObserver.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...TRANSLATABLE_ATTRS],
    });
  }

  if (Observer && doc.head) {
    headObserver = new Observer(() => {
      if (applying || getLocale() !== 'zh-CN') return;
      applying = true;
      try {
        translateDocumentTitle();
      } finally {
        applying = false;
      }
    });
    headObserver.observe(doc.head, { subtree: true, childList: true, characterData: true });
  }

  const unsubscribe = subscribe((locale) => apply(locale));
  apply(getLocale());

  return {
    apply,
    disconnect() {
      unsubscribe();
      bodyObserver?.disconnect();
      headObserver?.disconnect();
    },
  };
}

let activeOverlay: OverlayController | null = null;

/** Initializes the global i18n overlay once from main.ts. */
export function startI18nOverlay(): OverlayController {
  applyDocumentLang(i18n.locale);
  if (!activeOverlay) {
    activeOverlay = createOverlay();
  }
  return activeOverlay;
}
