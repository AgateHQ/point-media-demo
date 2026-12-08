<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { readerContext } from '../data';
  import { demo } from '../demo.svelte';
  import { discoverPublications, discoverVideo, fetchDiscoverArticles, localDiscoverArticles, shuffleDiscoverArticles, type DiscoverArticle, type DiscoverPublication, type DiscoverView } from '../discover';
  import { motionDelay, prefersReducedMotion, reducedMotionPreference } from '../motion';
  import Icon from './Icon.svelte';
  import ResponsiveImage from './ResponsiveImage.svelte';
  import BackgroundVideo from './BackgroundVideo.svelte';
  import PublicationLogo from './PublicationLogo.svelte';
  import PublicationBookshelf from './PublicationBookshelf.svelte';
  let { view = $bindable(), closing, onclose, onenter }: {
    view: DiscoverView;
    closing: boolean;
    onclose: () => void;
    onenter: (article: DiscoverArticle, motion: 'down' | 'up') => void;
  } = $props();
  const localArticles = localDiscoverArticles();
  const publicReader = readerContext.edition?.mode === 'publication';
  const publisherFavourites = readerContext.variant === 'real-publishers';
  let articles = $state.raw(publicReader ? [] : shuffleDiscoverArticles(localArticles));
  let networkArticles = $state.raw<DiscoverArticle[]>([]);
  let editions = $derived(discoverPublications(networkArticles));
  let showingShelf = $derived(view !== 'articles');
  let articlesButton = $state<HTMLButtonElement>();
  let bookshelfButton = $state<HTMLButtonElement>();
  let shelfEditions = $derived(view === 'favourites'
    ? editions.filter(({ publication }) => demo.data.favouritePublicationIds.includes(publication.id))
    : editions);
  let catalogUnavailable = $state(false);
  let index = $state(0);
  let active = $derived(articles[index]);
  let outgoing = $state('');
  let dragging = $state(false);
  let dragX = $state(0);
  let dragY = $state(0);
  let dragRotate = $state(0);
  let animationTimer = 0;
  let dragFrame = 0;

  onMount(() => {
    if (!publicReader) return;
    const controller = new AbortController();
    fetchDiscoverArticles(controller.signal).then(loadedArticles => {
      if (controller.signal.aborted) return;
      networkArticles = loadedArticles;
      articles = shuffleDiscoverArticles([...localArticles, ...loadedArticles]);
    }).catch(() => {
      if (controller.signal.aborted) return;
      catalogUnavailable = true;
      articles = shuffleDiscoverArticles(localArticles);
    });
    return () => controller.abort();
  });

  function relative(cardIndex: number) {
    let rel = cardIndex - index;
    if (rel > articles.length / 2) rel -= articles.length;
    if (rel < -articles.length / 2) rel += articles.length;
    return rel;
  }
  function resetDrag() {
    if (dragFrame) cancelAnimationFrame(dragFrame);
    dragFrame = 0;
    dragging = false;
    dragX = dragY = dragRotate = 0;
  }
  function advance(delta: number) {
    index = (index + delta + articles.length) % articles.length;
  }
  function move(delta: number) {
    if (closing || outgoing || articles.length < 2) return;
    resetDrag();
    const delay = motionDelay(300);
    if (!delay) {
      advance(delta);
      return;
    }
    outgoing = delta > 0 ? 'swipe-out-left' : 'swipe-out-right';
    animationTimer = window.setTimeout(() => {
      animationTimer = 0;
      advance(delta);
      outgoing = '';
    }, delay);
  }
  function enter(motion: 'down' | 'up' = 'down') {
    if (closing || outgoing || !active) return;
    resetDrag();
    outgoing = motion === 'down' && !prefersReducedMotion() ? 'enter-article' : 'opening';
    onenter(active, motion);
  }
  async function showView(next: DiscoverView) {
    if (outgoing || closing) return;
    resetDrag();
    view = next;
    await tick();
    (next === 'articles' ? bookshelfButton : articlesButton)?.focus({ preventScroll: true });
  }
  function enterPublication(edition: DiscoverPublication) {
    if (outgoing) return;
    if (edition.publication.id === demo.data.publication) {
      onclose();
      return;
    }
    resetDrag();
    outgoing = 'opening';
    onenter({ story: edition.lead, publication: edition.publication, href: edition.href }, 'up');
  }
  function gestures(node: HTMLElement) {
    let origin: { x: number; y: number; id: number; time: number } | null = null;
    let wheelDistance = 0;
    let wheelTimer = 0;
    let pointerX = 0;
    let pointerY = 0;
    const down = (e: PointerEvent) => {
      if (outgoing || !(e.target instanceof Element) || e.target.closest('button,a,input,select,textarea')) return;
      origin = { x: e.clientX, y: e.clientY, id: e.pointerId, time: performance.now() };
      dragging = !prefersReducedMotion();
      node.setPointerCapture(e.pointerId);
    };
    const drag = (e: PointerEvent) => {
      if (!origin || e.pointerId !== origin.id) return;
      if (prefersReducedMotion()) return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!dragFrame) dragFrame = requestAnimationFrame(() => {
        dragFrame = 0;
        if (!origin) return;
        dragX = pointerX - origin.x;
        dragY = Math.max(-36, pointerY - origin.y);
        dragRotate = Math.max(-13, Math.min(13, dragX / node.clientWidth * 24));
      });
    };
    const up = (e: PointerEvent) => {
      if (!origin || e.pointerId !== origin.id) return;
      const dx = e.clientX - origin.x, dy = e.clientY - origin.y;
      const elapsed = Math.max(1, performance.now() - origin.time);
      origin = null;
      if (Math.abs(dy) > Math.max(64, window.innerHeight * .09) && Math.abs(dy) > Math.abs(dx) * .72) enter(dy < 0 ? 'up' : 'down');
      else if ((Math.abs(dx) > Math.max(44, node.clientWidth * .11) || Math.abs(dx) / elapsed > .55) && Math.abs(dx) > Math.abs(dy) * .72) move(dx < 0 ? 1 : -1);
      else resetDrag();
    };
    const cancel = () => { origin = null; resetDrag(); };
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      e.preventDefault();
      if (outgoing || !active) return;
      if (e.deltaY <= 0) { wheelDistance = 0; return; }
      const deltaMode = e.deltaMode;
      wheelDistance += e.deltaY * (deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : deltaMode === WheelEvent.DOM_DELTA_PAGE ? node.clientHeight : 1);
      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => { wheelDistance = 0; }, 180);
      if (wheelDistance >= 90) { wheelDistance = 0; enter('up'); }
    };
    const motion = reducedMotionPreference();
    const motionChanged = () => {
      if (!motion.matches) return;
      resetDrag();
      const delta = outgoing === 'swipe-out-left' ? 1 : outgoing === 'swipe-out-right' ? -1 : 0;
      if (!delta) return;
      window.clearTimeout(animationTimer);
      animationTimer = 0;
      advance(delta);
      outgoing = '';
    };
    node.addEventListener('pointerdown', down, { passive: true });
    node.addEventListener('pointermove', drag, { passive: true });
    node.addEventListener('pointerup', up, { passive: true });
    node.addEventListener('pointercancel', cancel, { passive: true });
    node.addEventListener('wheel', wheel, { passive: false });
    motion.addEventListener('change', motionChanged);
    return { destroy() {
      window.clearTimeout(animationTimer); window.clearTimeout(wheelTimer);
      if (dragFrame) cancelAnimationFrame(dragFrame);
      node.removeEventListener('pointerdown', down); node.removeEventListener('pointermove', drag);
      node.removeEventListener('pointerup', up); node.removeEventListener('pointercancel', cancel); node.removeEventListener('wheel', wheel);
      motion.removeEventListener('change', motionChanged);
    } };
  }
  function keydown(e: KeyboardEvent) {
    if (demo.sheet !== 'discover' || showingShelf || !active || e.defaultPrevented || e.target instanceof HTMLSelectElement) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
    if (e.key === 'ArrowDown') { e.preventDefault(); enter(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); enter('up'); }
  }
</script>

<svelte:window onkeydown={keydown} />
<div class="discover-chrome" class:bookshelf-chrome={showingShelf} class:favourites-enabled={publisherFavourites}>
  {#if !showingShelf}
    {#if active}<span class="discover-section-label">{catalogUnavailable ? 'THIS EDITION ONLY' : 'DISCOVER'}</span>
    {:else}<span role="status">{publicReader ? 'Loading articles…' : 'No articles available'}</span>{/if}
  {/if}
  <div class="discover-chrome-actions">
    {#if showingShelf}
      <button class="discover-bookshelf-button" bind:this={articlesButton} onclick={() => showView('articles')} disabled={!!outgoing || closing} aria-label="Back to articles">
        <span class="bookshelf-back-icon"><Icon /></span><span>Articles</span>
      </button>
    {/if}
    {#if view !== 'bookshelf'}
      <button class="discover-bookshelf-button" bind:this={bookshelfButton} onclick={() => showView('bookshelf')} disabled={!!outgoing || closing} aria-label="Browse publication bookshelf">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M3 4h4v11H3zM8 3h4v12H8zM13 5l3-1 3 10-3 1zM2 17h17" /></svg><span>Bookshelf</span>
      </button>
    {/if}
    {#if publisherFavourites && view !== 'favourites'}
      <button class="discover-bookshelf-button" onclick={() => showView('favourites')} disabled={!!outgoing || closing}><Icon name="heart" /><span>Favourites</span></button>
    {/if}
    <button class="close" onclick={onclose} aria-label={showingShelf ? 'Close dialog' : 'Close discover'}>×</button>
  </div>
</div>
{#if showingShelf}
  {#key view}
    <PublicationBookshelf editions={shelfEditions} favourites={view === 'favourites'} disabled={!!outgoing || closing} onselect={enterPublication} />
  {/key}
{:else}
<div id="discover-deck" class="discover-deck" aria-live="polite" use:gestures>
  {#each articles as { story, publication: p, href }, i (`${href || story.id}:${i}`)}
    {@const rel = relative(i)}
    {#if Math.abs(rel) <= 1}
      {@const activeCard = rel === 0}
      {@const title = story.title.replace(/\n/g, ' ')}
      {@const video = discoverVideo({ story, publication: p })}
      <article class={`discover-card ${activeCard ? outgoing : ''}`} class:active={activeCard} class:dragging={activeCard && dragging}
        data-pub={p.id} data-story-id={story.id} data-media={video ? 'video' : 'image'} aria-hidden={!activeCard}
        style={`--rel:${rel};--abs-rel:${Math.abs(rel)};--pub-accent:${p.brand};--pub-button-accent:${p.accent};--pub-bg:${p.color};--pub-ink:${p.ink};--pub-brand-ink:${p.brandInk};z-index:${activeCard ? 10 : 4};--drag-x:${activeCard ? dragX : 0}px;--drag-y:${activeCard ? dragY : 0}px;--drag-rotate:${activeCard ? dragRotate : 0}deg`}
        style:--publication-headline={p.typography?.headline} style:--publication-headline-weight={p.typography ? p.typography.headlineWeight ?? 700 : undefined}
        style:font-family={p.typography?.ui} style:--publication-label={p.typography?.label}>
        {#if video?.type !== 'youtube' && story.image}<ResponsiveImage class="discover-card-image" image={story.image} alt="" sizes="(max-width: 430px) calc(100vw - 30px), 400px" priority={activeCard ? 'high' : 'low'} />{/if}
        {#if video && activeCard}<BackgroundVideo source={video} title={`Video background for ${title}`} kind="discover" />{/if}
        <div class="discover-card-shade"></div>
        <div class="discover-card-top"><span class="discover-logo"><PublicationLogo publication={p} variant="icon" decorative /></span><span>{p.name}</span></div>
        <div class="discover-card-copy">
          {#if story.tag}<span class="discover-card-tag">{story.tag}</span>{/if}
          <h2 class="discover-card-title" title={title}>{title}</h2>
        </div>
        <div class="discover-card-bottom">
          <span>Scroll down to read</span>
          <button class="discover-select" onclick={() => enter()} disabled={!activeCard || !!outgoing || closing} aria-label={`Read article: ${title}`}><span>Read article</span><span class="discover-enter-icon" aria-hidden="true"><Icon /></span></button>
        </div>
      </article>
    {/if}
  {/each}
</div>
{#if articles.length > 1}
  <div class="discover-controls" role="group" aria-label="Browse Discover covers">
    <button onclick={() => move(-1)} disabled={closing} aria-label="Previous cover" aria-controls="discover-deck"><Icon /></button>
    <select aria-label="Jump to a cover" aria-controls="discover-deck" value={index} disabled={!!outgoing || closing}
      onchange={event => { resetDrag(); index = event.currentTarget.selectedIndex; }}>
      {#each articles as { story, publication, href }, i (`${href || story.id}:${i}`)}
        <option value={i}>{story.title.replace(/\n/g, ' ')} · {publication.name}</option>
      {/each}
    </select>
    <button class="discover-next" onclick={() => move(1)} disabled={closing} aria-label="Next cover" aria-controls="discover-deck"><span>Next</span><Icon /></button>
  </div>
{/if}
{/if}

<style>
  .discover-chrome-actions { display: flex; align-items: center; gap: 10px; }
  .discover-bookshelf-button { display: flex; align-items: center; justify-content: center; gap: 7px; min-height: 40px; padding: 9px 12px; border: 1px solid #ffffff55; border-radius: 999px; background: #050605d9; color: #fff; backdrop-filter: blur(16px); pointer-events: auto; font: 700 .6875rem/1.1 'DM Sans', sans-serif; }
  .discover-bookshelf-button > :global(svg), .bookshelf-back-icon :global(svg) { width: 16px; height: 16px; }
  .bookshelf-back-icon { display: flex; transform: rotate(180deg); }
  .discover-chrome.bookshelf-chrome { position: static; margin: 0 var(--shelf-gutter) 12px; }
  .bookshelf-chrome .discover-chrome-actions { width: 100%; }
  .bookshelf-chrome .discover-bookshelf-button { border-color: #00000029; background: #fff; color: #353535; backdrop-filter: none; }
  .bookshelf-chrome .close { margin-left: auto; border-color: transparent; background: transparent; color: #353535; backdrop-filter: none; }
  @media (max-width: 380px) {
    .favourites-enabled .discover-section-label { display: none; }
    .favourites-enabled .discover-chrome-actions { margin-left: auto; }
  }
  @media (max-width: 360px) { .discover-chrome-actions { gap: 7px; } .discover-bookshelf-button { padding: 9px 10px; } }
</style>
