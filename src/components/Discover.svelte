<script lang="ts">
  import { onMount, type Snippet } from 'svelte';
  import { readerContext } from '../data';
  import { demo, isFavouritePublication, toggleFavouritePublication } from '../demo.svelte';
  import { discoverPublications, discoverVideo, fetchDiscoverArticles, localDiscoverArticles, shuffleDiscoverArticles, type DiscoverArticle, type DiscoverPublication, type DiscoverView } from '../discover';
  import { motionDelay, prefersReducedMotion, reducedMotionPreference } from '../motion';
  import Icon from './Icon.svelte';
  import ResponsiveImage from './ResponsiveImage.svelte';
  import BackgroundVideo from './BackgroundVideo.svelte';
  import PublicationLogo from './PublicationLogo.svelte';
  import PublicationBookshelf from './PublicationBookshelf.svelte';
  let { view = $bindable(), closing, wallet, onclose, onenter }: {
    view: DiscoverView;
    closing: boolean;
    wallet: Snippet;
    onclose: () => void;
    onenter: (article: DiscoverArticle, motion: 'down' | 'up') => void;
  } = $props();
  const localArticles = localDiscoverArticles();
  const publicReader = readerContext.edition?.mode === 'publication';
  let articles = $state.raw(publicReader ? [] : shuffleDiscoverArticles(localArticles));
  let networkArticles = $state.raw<DiscoverArticle[]>([]);
  let editions = $derived(discoverPublications(networkArticles));
  let showingShelf = $derived(view === 'bookshelf' || view === 'favourites');
  let shelfEditions = $derived(view === 'favourites'
    ? editions.filter(({ publication }) => isFavouritePublication(publication.id))
    : editions);
  let closeButton: HTMLButtonElement;
  let loading = $state(publicReader);
  let catalogUnavailable = $state(false);
  let index = $state(0);
  let active = $derived(articles[index]);
  let outgoing = $state('');
  let muted = $state(true);
  let dragging = $state(false);
  let dragX = $state(0);
  let dragY = $state(0);
  let dragRotate = $state(0);
  let animationTimer = 0;
  let dragFrame = 0;

  onMount(() => {
    closeButton.focus({ preventScroll: true });
    if (!publicReader) return;
    const controller = new AbortController();
    fetchDiscoverArticles(controller.signal).then(loadedArticles => {
      if (controller.signal.aborted) return;
      networkArticles = loadedArticles;
      articles = shuffleDiscoverArticles([...localArticles, ...loadedArticles]);
      loading = false;
    }).catch(() => {
      if (controller.signal.aborted) return;
      catalogUnavailable = true;
      articles = shuffleDiscoverArticles(localArticles);
      loading = false;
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
    muted = true;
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
  function showView(next: DiscoverView) {
    if (outgoing || closing) return;
    resetDrag();
    view = next;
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
    if (demo.sheet !== 'discover' || view !== 'articles' || !active || e.defaultPrevented) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
    if (e.key === 'ArrowDown') { e.preventDefault(); enter(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); enter('up'); }
  }
</script>

<svelte:window onkeydown={keydown} />

<div class="discover-screen" class:discover-feed={view === 'articles'}>
  <header class="discover-toolbar">
    <button class="discover-icon-button" type="button" bind:this={closeButton} onclick={onclose} aria-label="Close discover">
      <Icon name="close" />
    </button>
    {#if catalogUnavailable && view === 'articles' && active}
      <span class="discover-status" role="status">This edition only</span>
    {/if}
    <button class="discover-bookshelf-button" type="button" onclick={() => showView(view === 'bookshelf' ? 'articles' : 'bookshelf')}
      disabled={!!outgoing || closing} aria-pressed={view === 'bookshelf'}>
      <Icon name="bookshelf" /><span>Bookshelf</span>
    </button>
  </header>

  {#if showingShelf}
    <div class="discover-panel discover-shelf">
      {#if loading && !shelfEditions.length}
        <p class="discover-empty" role="status">Loading publications…</p>
      {:else}
        {#key view}
          <PublicationBookshelf editions={shelfEditions} favourites={view === 'favourites'} disabled={!!outgoing || closing} onselect={enterPublication} />
        {/key}
      {/if}
    </div>
  {:else if view === 'axate'}
    <section class="discover-panel discover-account" aria-labelledby="discover-account-title">
      <span class="discover-account-avatar"><Icon name="avatar" /></span>
      <h2 id="discover-account-title">My Axate</h2>
      {@render wallet()}
    </section>
  {:else}
    <div class="discover-stage">
      <div id="discover-deck" class="discover-deck" use:gestures>
        {#each articles as { story, publication, href }, i (`${href || story.id}:${i}`)}
          {@const rel = relative(i)}
          {#if Math.abs(rel) <= 1}
            {@const activeCard = rel === 0}
            {@const title = story.title.replace(/\n/g, ' ')}
            {@const video = discoverVideo({ story, publication })}
            {@const saved = isFavouritePublication(publication.id)}
            <article class={`discover-card ${activeCard ? outgoing : ''}`} class:active={activeCard} class:dragging={activeCard && dragging}
              data-pub={publication.id} data-story-id={story.id} data-media={video ? 'video' : 'image'} inert={!activeCard}
              style:--rel={rel} style:--abs-rel={Math.abs(rel)} style:z-index={activeCard ? 10 : 4}
              style:--drag-x={activeCard ? `${dragX}px` : '0px'} style:--drag-y={activeCard ? `${dragY}px` : '0px'}
              style:--drag-rotate={activeCard ? `${dragRotate}deg` : '0deg'}
              style:--pub-accent={publication.accent} style:--pub-bg={publication.canvas}
              style:--publication-headline={publication.typography?.headline}
              style:--publication-headline-weight={publication.typography?.headlineWeight}
              style:font-family={publication.typography?.ui} style:--publication-label={publication.typography?.label}>
              {#if story.image}
                <ResponsiveImage class="discover-card-image" image={story.image} alt="" sizes="(max-width: 500px) 100vw, 500px" priority={activeCard ? 'high' : 'low'} />
              {/if}
              {#if video && activeCard}
                <BackgroundVideo source={video} {title} kind="discover" {muted} playback={muted ? 'auto' : 'play'} />
              {/if}
              <div class="discover-card-shade"></div>
              <div class="discover-story">
                <div class="discover-card-copy">
                  <p class="discover-card-byline"><strong>{publication.name}</strong>{#if story.tag}<span>{story.tag}</span>{/if}</p>
                  <h2 class="discover-card-title" title={title}>{title}</h2>
                </div>
                <div class="discover-rail">
                  {#if video}
                    <button class="discover-icon-button" type="button" onclick={() => { muted = !muted; }}
                      disabled={!!outgoing || closing} aria-label={muted ? 'Unmute video' : 'Mute video'}>
                      <Icon name={muted ? 'volume-muted' : 'volume'} />
                    </button>
                  {/if}
                  <button class="discover-icon-button discover-favourite" type="button"
                    onclick={() => toggleFavouritePublication(publication.id)} disabled={!!outgoing || closing}
                    aria-label={`Favourite ${publication.name}`} aria-pressed={saved} title={saved ? 'Remove favourite' : 'Add to favourites'}>
                    <Icon name={saved ? 'check' : 'plus'} />
                  </button>
                  <span class="discover-logo"><PublicationLogo {publication} variant="icon" decorative /></span>
                </div>
              </div>
            </article>
          {/if}
        {/each}
        {#if !active}<p class="discover-empty" role="status">{loading ? 'Loading articles…' : 'No articles available'}</p>{/if}
      </div>
      {#if active}
        <div class="discover-story-controls">
          <button class="discover-select" type="button" onclick={() => enter()} disabled={!!outgoing || closing}
            aria-label={`Read article: ${active.story.title.replace(/\n/g, ' ')}`}>Read article <Icon /></button>
          {#if articles.length > 1}
            <div class="discover-step" role="group" aria-label="Browse Discover covers">
              <button class="discover-icon-button discover-previous" type="button" onclick={() => move(-1)} disabled={closing}
                aria-label="Previous cover" aria-controls="discover-deck"><Icon /></button>
              <button class="discover-icon-button" type="button" onclick={() => move(1)} disabled={closing}
                aria-label="Next cover" aria-controls="discover-deck"><Icon /></button>
            </div>
          {/if}
        </div>
        <span class="discover-sr-only" aria-live="polite">{active.story.title.replace(/\n/g, ' ')} · {active.publication.name}</span>
      {/if}
    </div>
  {/if}

  <nav class="discover-nav" aria-label="Discover navigation">
    <button type="button" onclick={() => showView('favourites')} disabled={!!outgoing || closing} aria-current={view === 'favourites' ? 'page' : undefined}>
      <span class="discover-nav-icon"><Icon name="heart" /></span><span>Favourites</span>
    </button>
    <button type="button" onclick={() => showView('articles')} disabled={!!outgoing || closing} aria-current={view === 'articles' || view === 'bookshelf' ? 'page' : undefined}>
      <span class="discover-nav-icon"><Icon name="discover" /></span><span>Discover</span>
    </button>
    <button type="button" onclick={() => showView('axate')} disabled={!!outgoing || closing} aria-current={view === 'axate' ? 'page' : undefined}>
      <span class="discover-nav-icon discover-nav-avatar"><Icon name="avatar" /></span><span>My Axate</span>
    </button>
  </nav>
</div>

<style>
  .discover-screen {
    --discover-gutter: max(18px, env(safe-area-inset-left), env(safe-area-inset-right));
    --discover-ink: #f5f7f1;
    --discover-mint: #b5ebc8;
    position: relative;
    display: grid;
    grid-template-rows: auto minmax(0, 1fr) auto;
    height: 100%;
    overflow: hidden;
    background: #101b16;
    color: var(--discover-ink);
    font-family: 'DM Sans', sans-serif;
  }
  .discover-feed { grid-template-rows: minmax(0, 1fr) auto; }
  .discover-toolbar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: max(12px, env(safe-area-inset-top)) var(--discover-gutter) 10px;
  }
  .discover-feed .discover-toolbar {
    position: absolute;
    z-index: 30;
    inset: 0 0 auto;
    pointer-events: none;
  }
  .discover-status { font-size: .75rem; text-shadow: 0 1px 8px #000; }
  .discover-icon-button, .discover-bookshelf-button {
    display: inline-grid;
    place-items: center;
    min-width: 44px;
    min-height: 44px;
    padding: 0;
    border: 1px solid #f5f7f153;
    border-radius: 12px;
    background: #0e1a16d9;
    color: var(--discover-ink);
    backdrop-filter: blur(10px);
    pointer-events: auto;
  }
  .discover-icon-button :global(svg), .discover-bookshelf-button :global(svg) { width: 20px; height: 20px; }
  .discover-bookshelf-button {
    grid-auto-flow: column;
    gap: 7px;
    margin-left: auto;
    padding-inline: 10px;
    font-size: .8125rem;
    font-weight: 700;
  }
  .discover-bookshelf-button[aria-pressed='true'], .discover-favourite[aria-pressed='true'] {
    background: var(--discover-mint);
    color: #13291d;
    border-color: var(--discover-mint);
  }
  .discover-panel {
    --shelf-gutter: var(--discover-gutter);
    min-height: 0;
    overflow: auto;
    overscroll-behavior: contain;
    padding-block: clamp(12px, 4vh, 36px);
  }
  .discover-account { padding-inline: var(--discover-gutter); }
  .discover-account h2 { margin: 12px 0 8px; font-size: clamp(1.625rem, 5.5vw, 2rem); }
  .discover-account > :global(p:not(.fine-print)) { margin-bottom: 24px; }
  .discover-account-avatar { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 14px; background: #224133; color: var(--discover-mint); }
  .discover-account-avatar :global(svg) { width: 28px; height: 28px; }
  .discover-stage { position: relative; min-height: 0; background: #111d17; }
  .discover-story {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    gap: clamp(12px, 4vw, 20px);
    margin-top: auto;
  }
  .discover-card-byline { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; margin: 0 0 8px; color: #e3ebe3; font-size: .8125rem; line-height: 1.3; }
  .discover-card-byline strong { font-weight: 800; }
  .discover-card-byline span { color: #c1d0c4; font-family: var(--publication-label, inherit); }
  .discover-card-title {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 5;
    line-clamp: 5;
    overflow: hidden;
    margin: 0;
    color: #fff;
    font: var(--publication-headline-weight, 800) clamp(1.5rem, 7vw, 2.25rem)/1.06 var(--publication-headline, 'Manrope', sans-serif);
    letter-spacing: -.035em;
    overflow-wrap: anywhere;
    text-shadow: 0 3px 18px #000b;
  }
  .discover-rail { display: grid; justify-items: center; gap: 10px; }
  .discover-logo {
    display: grid;
    place-items: center;
    width: clamp(54px, 16vw, 74px);
    aspect-ratio: 1;
    padding: 6px;
    overflow: hidden;
    border-radius: 14px;
    border-bottom: 3px solid var(--pub-accent);
    background: #fcf9f0;
    color: #17261e;
    box-shadow: 0 6px 16px #0006;
    font-size: 1.375rem;
    font-weight: 800;
  }
  .discover-logo :global(.publication-logo) { width: 100%; height: 100%; }
  .discover-story-controls {
    position: absolute;
    z-index: 20;
    inset: auto var(--discover-gutter) 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    pointer-events: none;
  }
  .discover-select {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 44px;
    padding: 8px 14px;
    border-radius: 12px;
    background: #f1f5e9;
    color: #12221a;
    font-size: .875rem;
    font-weight: 800;
    pointer-events: auto;
  }
  .discover-select :global(svg) { width: 17px; height: 17px; transform: rotate(90deg); }
  .discover-step { display: flex; gap: 8px; }
  .discover-previous :global(svg) { transform: rotate(180deg); }
  .discover-nav {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 4px;
    padding: 6px var(--discover-gutter) max(6px, env(safe-area-inset-bottom));
    border-top: 1px solid #b5ebc835;
    background: #14241b;
  }
  .discover-nav button {
    position: relative;
    display: grid;
    justify-items: center;
    align-content: center;
    gap: 3px;
    min-height: 54px;
    padding: 4px;
    border-radius: 10px;
    background: transparent;
    color: #bdcabc;
    font: 700 .75rem/1.1 'DM Sans', sans-serif;
  }
  .discover-nav button[aria-current='page'] { color: #e5f5e9; background: #284332; }
  .discover-nav button[aria-current='page']::before {
    content: '';
    position: absolute;
    top: -7px;
    width: 24px;
    height: 2px;
    background: var(--discover-mint);
  }
  .discover-nav-icon { display: grid; place-items: center; width: 26px; height: 24px; color: var(--discover-mint); }
  .discover-nav-icon :global(svg) { width: 21px; height: 21px; }
  .discover-nav-avatar { border-radius: 7px; background: #345443; }
  .discover-nav-avatar :global(svg) { width: 17px; height: 17px; }
  .discover-screen :global(button:focus-visible) { outline: 2px solid var(--discover-mint); outline-offset: 2px; }
  .discover-empty { margin: clamp(3rem, 16vh, 8rem) var(--discover-gutter) 0; text-align: center; color: #d2e1d6; }
  .discover-sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

  @media (max-height: 560px) {
    .discover-card-title { -webkit-line-clamp: 4; line-clamp: 4; font-size: clamp(1.375rem, 6vw, 1.75rem); }
    .discover-rail { gap: 6px; }
    .discover-logo { width: 50px; }
  }
</style>
