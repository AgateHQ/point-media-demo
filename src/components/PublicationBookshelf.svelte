<script lang="ts">
  import { untrack } from 'svelte';
  import { demo } from '../demo.svelte';
  import type { DiscoverPublication } from '../discover';
  import { prefersReducedMotion } from '../motion';
  import Icon from './Icon.svelte';
  import PublicationLogo from './PublicationLogo.svelte';
  import ResponsiveImage from './ResponsiveImage.svelte';

  let { editions, disabled = false, favourites = false, onselect }: {
    editions: DiscoverPublication[];
    disabled?: boolean;
    favourites?: boolean;
    onselect: (edition: DiscoverPublication) => void;
  } = $props();
  const currentPublicationId = untrack(() => demo.data.publication);
  let currentEdition = $derived(editions.find(edition => edition.publication.id === currentPublicationId));
  let shelf = $derived(currentEdition ? [currentEdition, ...editions.filter(edition => edition !== currentEdition)] : editions);
  let track = $state<HTMLUListElement>();
  let atStart = $state(true);
  let atEnd = $state(true);

  $effect(() => {
    if (!track || !shelf.length) return;
    updateScrollState();
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(track);
    return () => observer.disconnect();
  });

  function updateScrollState() {
    if (!track) return;
    atStart = track.scrollLeft <= 1;
    atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
  }

  function scrollShelf(direction: -1 | 1) {
    if (!track) return;
    const first = track.children.item(0);
    const second = track.children.item(1);
    if (!first || !second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    track.scrollBy({ left: direction * step, behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
  }

  function titleFont(id: string) {
    if (id === 'the-scoop') return "'Anton', Impact, sans-serif";
    if (id === 'full-time') return "'Barlow Condensed', 'Arial Narrow', sans-serif";
    if (['evening-lantern', 'northgate-ledger'].includes(id)) return "Georgia, 'Times New Roman', serif";
    return "'Manrope', sans-serif";
  }
</script>

<section class="publication-bookshelf" id="discover-bookshelf" aria-labelledby="bookshelf-title">
  <div class="bookshelf-heading">
    <div>
      <h2 id="bookshelf-title">{favourites ? 'Favourite publishers' : 'Publications'}</h2>
      {#if shelf.length}<p>{shelf.length} {shelf.length === 1 ? 'edition' : 'editions'}</p>{/if}
    </div>
    {#if shelf.length > 1}
      <div class="bookshelf-controls" role="group" aria-label="Browse publications">
        <button type="button" class="bookshelf-previous" onclick={() => scrollShelf(-1)} disabled={disabled || atStart}
          aria-label="Previous publication" aria-controls="bookshelf-editions"><Icon /></button>
        <button type="button" onclick={() => scrollShelf(1)} disabled={disabled || atEnd}
          aria-label="Next publication" aria-controls="bookshelf-editions"><Icon /></button>
      </div>
    {/if}
  </div>
  {#if !shelf.length}
    <div class="bookshelf-empty">
      {#if favourites}
        <h3>No favourites yet</h3>
        <p>Open a publisher and tap the heart to save it here.</p>
      {:else}
        <p>No editions available.</p>
      {/if}
    </div>
  {:else}
    <ul class="bookshelf-track" id="bookshelf-editions" role="list" bind:this={track} onscroll={updateScrollState}>
      {#each shelf as edition (edition.publication.id)}
        {@const p = edition.publication}
        {@const current = edition === currentEdition}
        {@const articleCount = `${edition.articleCount} ${edition.articleCount === 1 ? 'article' : 'articles'}`}
        <li class="bookshelf-slot">
          <button type="button" class="bookshelf-publication" {disabled} onclick={() => onselect(edition)}
            aria-label={`Open ${p.name}, ${articleCount}`} aria-current={current ? 'true' : undefined}
            style={`--book-brand:${p.brand};--book-paper:${p.color};--book-ink:${p.ink};--book-title-font:${p.typography?.headline ?? titleFont(p.id)}`}
            style:--book-title-weight={p.typography ? p.typography.headlineWeight ?? 700 : 800}
            style:--book-masthead={p.header} style:--book-masthead-ink={p.headerInk ?? '#fff'}>
            <span class="shelf-cover" aria-hidden="true">
              <span class="shelf-masthead" class:text-masthead={!!p.typography && !p.logoUrl}><PublicationLogo publication={p} decorative /></span>
              <span class="shelf-photo">
                {#if edition.lead.image}<ResponsiveImage class="shelf-image" image={edition.lead.image} alt="" sizes="246px" priority="low" loading="lazy" />{/if}
              </span>
              <span class="shelf-cover-copy"><strong>{edition.lead.title.replace(/\n/g, ' ')}</strong></span>
            </span>
            <span class="shelf-name">{p.name}</span>
            <span class="shelf-details">
              {#if current}<span class="shelf-current">Current edition</span>{/if}
              <span>{articleCount}</span>
            </span>
          </button>
        </li>
      {/each}
    </ul>
  {/if}
</section>

<style>
  .publication-bookshelf {
    --shelf-gutter: max(20px, env(safe-area-inset-left), env(safe-area-inset-right));
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: safe center;
    gap: 18px;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding-block: max(76px, calc(env(safe-area-inset-top) + 60px)) max(26px, env(safe-area-inset-bottom));
    background: radial-gradient(ellipse at 30% 10%, #fafafa, #eeeeed 75%);
    color: #171717;
  }
  .bookshelf-heading { display: flex; justify-content: space-between; align-items: end; gap: 8px; padding-inline: var(--shelf-gutter); }
  .bookshelf-heading h2 { margin: 0; font: 800 clamp(1.5rem, 7vw, 2.125rem)/1.08 'Manrope', sans-serif; letter-spacing: -.045em; }
  .bookshelf-heading p, .shelf-details { color: #555; font: 700 .8125rem/1.3 'DM Sans', sans-serif; }
  .bookshelf-heading p { margin: 6px 0 0; }
  .bookshelf-controls { display: flex; flex: none; gap: 8px; }
  .bookshelf-controls button { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 1px solid #0002; border-radius: 50%; background: #fff; color: #171717; }
  .bookshelf-controls button:disabled { opacity: .4; cursor: default; }
  .bookshelf-controls :global(svg) { width: 18px; height: 18px; }
  .bookshelf-previous :global(svg) { transform: rotate(180deg); }
  .bookshelf-empty { max-width: 16rem; margin: 24px auto 0; text-align: center; color: #343434; }
  .bookshelf-empty h3 { margin: 0 0 8px; font-size: 1.125rem; }
  .bookshelf-empty p { margin: 0; font-size: .9375rem; line-height: 1.5; }
  .bookshelf-track { display: flex; flex: none; gap: 16px; overflow-x: auto; overscroll-behavior-x: contain; margin: 0; padding: 6px var(--shelf-gutter) 16px; list-style: none; scroll-snap-type: x mandatory; scroll-padding-inline: var(--shelf-gutter); }
  .bookshelf-slot { flex: 0 0 min(66%, 246px); min-width: 0; scroll-snap-align: start; }
  .bookshelf-publication { display: block; width: 100%; padding: 0; border: 0; background: transparent; color: inherit; text-align: left; }
  .bookshelf-publication:hover { filter: none !important; }
  .shelf-cover { position: relative; isolation: isolate; display: flex; flex-direction: column; width: 100%; aspect-ratio: 4 / 5; overflow: hidden; border: 1px solid #0002; border-radius: 1px 3px 3px 1px; color: var(--book-ink); background: var(--book-paper); box-shadow: 4px 4px 12px #0002; transition: transform var(--motion-duration-quick) var(--motion-ease-standard); }
  [aria-current=true] .shelf-cover { border-color: var(--book-brand); box-shadow: 0 0 0 1px var(--book-brand), 4px 4px 12px #0002; }
  .shelf-cover::after { content: ''; position: absolute; z-index: 2; inset: 0; background: linear-gradient(90deg, #0000000c, #ffffff66 2%, #00000008 4%, transparent 7%); pointer-events: none; }
  .bookshelf-publication:hover .shelf-cover, .bookshelf-publication:focus-visible .shelf-cover { transform: translateY(-3px); }
  .bookshelf-publication:focus-visible, .bookshelf-controls button:focus-visible { outline: 2px solid #171717; outline-offset: 3px; }
  .shelf-masthead { display: flex; align-items: center; justify-content: center; height: 46px; flex-shrink: 0; padding: 6px 10px; background: #fff; }
  .shelf-masthead :global(.publication-logo) { width: 100%; height: 100%; object-fit: contain; object-position: center; }
  .shelf-masthead.text-masthead { height: auto; min-height: 46px; color: var(--book-masthead-ink); background: var(--book-masthead); border-bottom: 1px solid var(--book-brand); }
  .text-masthead :global(.publication-text-logo) { height: auto; font-size: 1rem; text-align: center; }
  .shelf-photo { display: block; flex: 1; min-height: 0; overflow: hidden; background: color-mix(in srgb, var(--book-brand) 10%, var(--book-paper)); }
  .shelf-photo :global(picture) { display: block; width: 100%; height: 100%; }
  .shelf-photo :global(.shelf-image) { display: block; width: 100%; height: 100%; object-fit: cover; }
  .shelf-cover-copy { display: block; flex: none; padding: 12px; }
  .shelf-cover-copy strong { display: -webkit-box; -webkit-line-clamp: 3; line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; color: var(--book-ink); font: var(--book-title-weight) clamp(.9375rem, 4vw, 1.1875rem)/1.15 var(--book-title-font); letter-spacing: -.025em; }
  .shelf-name { display: block; margin-top: 12px; font: 800 1.0625rem/1.2 'Manrope', sans-serif; overflow-wrap: anywhere; }
  .shelf-details { display: flex; align-items: baseline; flex-wrap: wrap; gap: 5px 8px; margin-top: 6px; }
  .shelf-current { padding: 3px 7px; border-radius: 4px; background: var(--book-paper); color: var(--book-brand); border: 1px solid color-mix(in srgb, var(--book-brand) 25%, transparent); }
  @media (max-height: 540px) { .shelf-cover { aspect-ratio: 5 / 4; } }
  @media (prefers-reduced-motion: reduce) { .shelf-cover { transition: none; } .bookshelf-publication:hover .shelf-cover, .bookshelf-publication:focus-visible .shelf-cover { transform: none; } }
</style>
