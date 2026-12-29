import { describe, expect, it } from 'vitest';
import { EXACT_TRANSLATIONS, isProtectedValue, translateText } from '../src/i18n/dictionary';
import { createOverlay } from '../src/i18n/overlay';
import { detectBrowserLocale, type Locale } from '../src/i18n/state.svelte';

// ---- Minimal zero-dependency DOM mock for testing overlay.ts in Node ----

class MockNode {
  nodeType: number;
  parentElement: MockElement | null = null;
  childNodes: MockNode[] = [];
  constructor(nodeType: number) {
    this.nodeType = nodeType;
  }
}

class MockText extends MockNode {
  nodeValue: string;
  constructor(value: string) {
    super(3);
    this.nodeValue = value;
  }
}

class MockElement extends MockNode {
  tagName: string;
  private attrs = new Map<string, string>();
  private classes = new Set<string>();

  classList = {
    contains: (c: string) => this.classes.has(c),
  };

  constructor(tagName: string, attrs: Record<string, string> = {}) {
    super(1);
    this.tagName = tagName.toUpperCase();
    for (const [k, v] of Object.entries(attrs)) {
      this.setAttribute(k, v);
    }
  }

  get children(): MockElement[] {
    return this.childNodes.filter((n): n is MockElement => n.nodeType === 1);
  }

  get firstElementChild(): MockElement | null {
    return this.children[0] ?? null;
  }

  get lastElementChild(): MockElement | null {
    const ch = this.children;
    return ch.length ? ch[ch.length - 1]! : null;
  }

  append(...nodes: MockNode[]): this {
    for (const n of nodes) {
      n.parentElement = this;
      this.childNodes.push(n);
    }
    return this;
  }

  getAttribute(name: string): string | null {
    return this.attrs.get(name) ?? null;
  }

  hasAttribute(name: string): boolean {
    return this.attrs.has(name);
  }

  setAttribute(name: string, value: string): void {
    this.attrs.set(name, value);
    if (name === 'class') {
      this.classes = new Set(value.split(/\s+/).filter(Boolean));
    }
  }

  matchesSingle(sel: string): boolean {
    const parts = sel.trim().split(/\s+/);
    const matchPart = (el: MockElement, p: string): boolean => {
      if (p.startsWith('.')) return el.classes.has(p.slice(1));
      if (p.startsWith('[') && p.endsWith(']')) {
        const inner = p.slice(1, -1);
        const eq = inner.indexOf('=');
        if (eq === -1) return el.hasAttribute(inner);
        const k = inner.slice(0, eq);
        const v = inner.slice(eq + 1).replace(/^["']|["']$/g, '');
        return el.getAttribute(k) === v;
      }
      return el.tagName === p.toUpperCase();
    };
    if (parts.length === 1) return matchPart(this, parts[0]!);
    // Descendant selector: "a b"
    if (!matchPart(this, parts[parts.length - 1]!)) return false;
    let cur = this.parentElement;
    for (let i = parts.length - 2; i >= 0; i--) {
      while (cur && !matchPart(cur, parts[i]!)) cur = cur.parentElement;
      if (!cur) return false;
      cur = cur.parentElement;
    }
    return true;
  }

  closest(selector: string): MockElement | null {
    const list = selector.split(',').map((s) => s.trim());
    let cur: MockElement | null = this;
    while (cur) {
      if (list.some((s) => cur!.matchesSingle(s))) return cur;
      cur = cur.parentElement;
    }
    return null;
  }
}

class MockMutationObserver {
  static instances: MockMutationObserver[] = [];
  private cb: MutationCallback;
  disconnected = false;

  constructor(cb: MutationCallback) {
    this.cb = cb;
    MockMutationObserver.instances.push(this);
  }

  observe(): void {}
  disconnect(): void {
    this.disconnected = true;
  }
  takeRecords(): MutationRecord[] {
    return [];
  }

  trigger(records: Array<Partial<MutationRecord>>): void {
    if (!this.disconnected) this.cb(records as MutationRecord[], this as unknown as MutationObserver);
  }
}

describe('i18n dictionary', () => {
  it('translates exact UI phrases and preserves surrounding whitespace', () => {
    expect(translateText('Overview')).toBe('概览');
    expect(translateText('  GEO funnel  ')).toBe('  GEO 漏斗  ');
    expect(translateText('AI crawlers')).toBe('AI 爬虫');
    expect(translateText('Setup checks')).toBe('配置检查');
    expect(translateText('Sync now')).toBe('立即同步');
    expect(translateText("System follows your device's light or dark setting.")).toBe('跟随系统将自动适配你设备的浅色或深色模式。');
    expect(translateText("Brand, query and page filters don't apply to country and device.")).toBe(
      '品牌、查询词和页面筛选不适用于国家/地区和设备维度。',
    );
  });

  it('supports context-specific translations for ambiguous short labels', () => {
    expect(translateText('Appearance')).toBe('外观');
    expect(translateText('Appearance', { context: 'dimension' })).toBe('搜索外观');
    expect(translateText('new')).toBe('new');
    expect(translateText('new', { context: 'pill' })).toBe('新增');
    expect(translateText('lost', { context: 'pill' })).toBe('流失');
  });

  it('translates dynamic parameterized templates accurately', () => {
    expect(translateText('1,234 rows written')).toBe('已写入 1,234 行');
    expect(translateText('Latest days are in for 2 of 5 sites')).toBe('已完成 2 / 5 个站点的近期数据');
    expect(translateText('Latest days: 2 of 5 sites')).toBe('近期数据：2 / 5 个站点');
    expect(translateText('Last 14 days')).toBe('最近 14 天');
    expect(translateText('3 to check')).toBe('3 项待检查');
    expect(translateText('1 to fix · 2 to check')).toBe('1 项待修复 · 2 项待检查');
    expect(translateText('Synced 5 min ago')).toBe('已同步 · 5 分钟前');
    expect(translateText('2 days ago')).toBe('2 天前');
    expect(translateText('Oct 4 – 31, 2026 · vs Sep 6 – Oct 3, 2026')).toBe('2026年10月4日 – 31日 · 对比 2026年9月6日 – 10月3日');
    expect(translateText('Overview · Searchkeep')).toBe('概览 · Searchkeep');
    expect(translateText('Show all 1,500 rows')).toBe('展开全部 1,500 行');
    expect(translateText('42 of 100 sitemap URLs indexed')).toBe('站点地图中 42 / 100 个 URL 已收录');
  });

  it('protects numbers, URLs, domains, emails, acronyms and arbitrary search queries', () => {
    const protectedSamples = [
      '1,420',
      '+42.0%',
      '−1.2',
      '$1.2k',
      '250 ms',
      '1m 24s',
      'https://searchkeep.routerseal.com/overview',
      '/pricing/enterprise',
      'sc-domain:example.com',
      'searchkeep.routerseal.com',
      'owner@example.com',
      'GSC',
      'Bing',
      'Cloudflare',
      'MCP',
      'OAuth',
      'CTR',
      'CWV',
      'LCP',
      'INP',
      'CLS',
      'D1',
      'JWT',
      'API',
      'how to deploy cloudflare workers',
    ];
    for (const s of protectedSamples) {
      expect(translateText(s)).toBe(s);
    }
    expect(isProtectedValue('owner@example.com')).toBe(true);
    expect(isProtectedValue('https://example.com/a')).toBe(true);
    expect(isProtectedValue('MCP')).toBe(true);
  });

  it('has substantial dictionary coverage', () => {
    expect(Object.keys(EXACT_TRANSLATIONS).length).toBeGreaterThan(250);
  });
});

describe('browser locale detection', () => {
  it('defaults to zh-CN for Chinese browser locales and en otherwise', () => {
    expect(detectBrowserLocale('zh-CN')).toBe('zh-CN');
    expect(detectBrowserLocale('zh-Hans')).toBe('zh-CN');
    expect(detectBrowserLocale('zh')).toBe('zh-CN');
    expect(detectBrowserLocale('en-US')).toBe('en');
    expect(detectBrowserLocale('ja-JP')).toBe('en');
    expect(detectBrowserLocale('')).toBe('en');
  });
});

describe('DOM overlay engine', () => {
  it('translates UI, skips protected/business-data zones, tracks live mutations and restores original English losslessly', () => {
    MockMutationObserver.instances = [];

    const htmlEl = new MockElement('html');
    const headEl = new MockElement('head');
    const bodyEl = new MockElement('body');

    const navLabel = new MockText('Overview');
    const navLink = new MockElement('a', { title: 'Searchkeep overview', 'aria-label': 'Overview' }).append(navLabel);

    const searchInput = new MockElement('input', { placeholder: 'Query contains…' });
    const codeText = new MockText('Overview');
    const codeEl = new MockElement('code').append(codeText);

    const noI18nText = new MockText('Settings');
    const noI18nEl = new MockElement('div', { 'data-no-i18n': '' }).append(noI18nText);

    const pathText = new MockText('/overview');
    const pathEl = new MockElement('span', { class: 'path' }).append(pathText);

    const emailText = new MockText('boss@routerseal.com');
    const emailEl = new MockElement('span', { class: 'email', title: 'boss@routerseal.com' }).append(emailText);

    // Table whose first column is raw search queries (even if a query happens to match a UI label!)
    const thText = new MockText('Query');
    const thEl = new MockElement('th').append(thText);
    const thead = new MockElement('thead').append(new MockElement('tr').append(thEl));

    const queryCellText = new MockText('Overview');
    const pillText = new MockText('new');
    const pillEl = new MockElement('span', { class: 'pill' }).append(pillText);
    const tdQuery = new MockElement('td').append(queryCellText, pillEl);
    const tdClicks = new MockText('from 120');
    const tdClicksEl = new MockElement('td').append(tdClicks);
    const tbody = new MockElement('tbody').append(new MockElement('tr').append(tdQuery, tdClicksEl));
    const table = new MockElement('table', { 'aria-label': 'Search performance by query' }).append(thead, tbody);

    const syncBtnText = new MockText('Sync now');
    const syncBtn = new MockElement('button').append(syncBtnText);

    const reviewBodyText = new MockText('Overview');
    const reviewEl = new MockElement('ul', { class: 'reviews' }).append(
      new MockElement('li').append(new MockElement('p', { class: 'body' }).append(reviewBodyText)),
    );

    bodyEl.append(navLink, searchInput, codeEl, noI18nEl, pathEl, emailEl, table, syncBtn, reviewEl);

    const mockDoc = {
      title: 'Overview · Searchkeep',
      documentElement: htmlEl,
      head: headEl,
      body: bodyEl,
    } as unknown as Document;

    let currentLocale: Locale = 'en';
    const listeners = new Set<(l: Locale) => void>();
    const setLocale = (l: Locale) => {
      currentLocale = l;
      for (const fn of listeners) fn(l);
    };

    const controller = createOverlay({
      doc: mockDoc,
      root: bodyEl as unknown as Element,
      MutationObserverCtor: MockMutationObserver as unknown as typeof MutationObserver,
      getLocale: () => currentLocale,
      subscribe: (fn) => {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
    });

    // Initially English: everything untouched.
    expect(htmlEl.getAttribute('lang') ?? (htmlEl as unknown as { lang: string }).lang).toBe('en');
    expect(navLabel.nodeValue).toBe('Overview');
    expect(mockDoc.title).toBe('Overview · Searchkeep');

    // Switch to Simplified Chinese.
    setLocale('zh-CN');
    expect((htmlEl as unknown as { lang: string }).lang).toBe('zh-CN');
    expect(mockDoc.title).toBe('概览 · Searchkeep');
    expect(navLabel.nodeValue).toBe('概览');
    expect(navLink.getAttribute('title')).toBe('Searchkeep 概览');
    expect(navLink.getAttribute('aria-label')).toBe('概览');
    expect(searchInput.getAttribute('placeholder')).toBe('查询词包含…');
    expect(thText.nodeValue).toBe('查询词');
    expect(pillText.nodeValue).toBe('新增');
    expect(tdClicks.nodeValue).toBe('原 120');
    expect(syncBtnText.nodeValue).toBe('立即同步');

    // Protected zones & raw data cells must remain completely untouched.
    expect(codeText.nodeValue).toBe('Overview');
    expect(noI18nText.nodeValue).toBe('Settings');
    expect(pathText.nodeValue).toBe('/overview');
    expect(emailText.nodeValue).toBe('boss@routerseal.com');
    expect(emailEl.getAttribute('title')).toBe('boss@routerseal.com');
    expect(queryCellText.nodeValue).toBe('Overview');
    expect(reviewBodyText.nodeValue).toBe('Overview');

    // Simulate Svelte mutating button text from "Sync now" -> "Syncing…" while in zh-CN.
    syncBtnText.nodeValue = 'Syncing…';
    MockMutationObserver.instances[0]!.trigger([{ type: 'characterData', target: syncBtnText as unknown as Node }]);
    expect(syncBtnText.nodeValue).toBe('同步中…');

    // Switch back to English: 100% lossless restoration (including the updated "Syncing…").
    setLocale('en');
    expect((htmlEl as unknown as { lang: string }).lang).toBe('en');
    expect(mockDoc.title).toBe('Overview · Searchkeep');
    expect(navLabel.nodeValue).toBe('Overview');
    expect(navLink.getAttribute('title')).toBe('Searchkeep overview');
    expect(navLink.getAttribute('aria-label')).toBe('Overview');
    expect(searchInput.getAttribute('placeholder')).toBe('Query contains…');
    expect(thText.nodeValue).toBe('Query');
    expect(pillText.nodeValue).toBe('new');
    expect(tdClicks.nodeValue).toBe('from 120');
    expect(syncBtnText.nodeValue).toBe('Syncing…');

    controller.disconnect();
  });
});
