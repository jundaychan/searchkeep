<script lang="ts">
  import Segmented from '../components/Segmented.svelte';
  import { i18n, type Locale } from './state.svelte';

  interface Props {
    variant?: 'compact' | 'segmented';
  }
  let { variant = 'compact' }: Props = $props();

  const OPTIONS: Array<{ value: Locale; label: string }> = [
    { value: 'en', label: 'English' },
    { value: 'zh-CN', label: '简体中文' },
  ];
</script>

{#if variant === 'segmented'}
  <div data-no-i18n>
    <Segmented label="Language" options={OPTIONS} value={i18n.locale} onchange={(v: Locale) => i18n.setLocale(v)} />
  </div>
{:else}
  <button
    type="button"
    class="btn ghost lang-toggle"
    data-no-i18n
    onclick={() => i18n.toggleLocale()}
    aria-label={i18n.isZh ? 'Switch language to English' : '切换界面语言为简体中文'}
    title={i18n.isZh ? 'Switch to English' : '切换为简体中文'}>
    <span class={{ active: i18n.isZh }}>中</span><span class="sep">/</span><span class={{ active: !i18n.isZh }}>EN</span>
  </button>
{/if}

<style>
  .lang-toggle {
    height: 28px;
    padding: 0 7px;
    gap: 2px;
    font-family: var(--mono);
    font-size: 11px;
    font-weight: 500;
    color: var(--text-3);
    letter-spacing: 0.02em;
    flex: none;
  }
  .lang-toggle:hover {
    color: var(--text-2);
  }
  .lang-toggle .active {
    color: var(--text);
    font-weight: 600;
  }
  .lang-toggle .sep {
    color: var(--text-4);
  }
</style>
