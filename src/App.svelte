<script lang="ts">
  import { onMount } from 'svelte';
  import { demo, currentPub, getStories, storyIndex, isPartnerMoment, canInstall, isIos, install, notify, move, registerModelTools, type BeforeInstallPromptEvent } from './demo.svelte';
  import { readerContext } from './data';
  import { discoverVideo } from './discover';
  import { readerGestures } from './gestures';
  import { previewVideo } from './readerMedia';
  import { photoArticleScrollTop, resetReaderScroll, settleEditionTurn, turnEdition } from './editionNavigation';
  import { prefersReducedMotion } from './motion';
  import Header from './components/Header.svelte';
  import Reader from './components/Reader.svelte';
  import ArticleVideoLead from './components/ArticleVideoLead.svelte';
  import StoryMedia from './components/StoryMedia.svelte';
  import Complete from './components/Complete.svelte';
  import EditionJourney from './components/EditionJourney.svelte';
  import Toast from './components/Toast.svelte';
  import Icon from './components/Icon.svelte';
  import PreviewTools from './components/PreviewTools.svelte';

  let pub = $derived(currentPub());
  let paper = $derived(pub.ink !== '#ffffff');
  let navigationKey = $derived(`${pub.id}:${demo.data.screen}:${demo.data.position}`);
  let articleStory = $derived(demo.data.screen === 'reader' && !isPartnerMoment()
    ? getStories()[storyIndex()]
    : undefined);
  let mediaStory = $derived(readerContext.variant === 'real-publishers' ? articleStory : undefined);
  let photoStory = $derived(mediaStory?.image && !mediaStory.videoUrl ? mediaStory : undefined);
  let separateCover = $derived(photoStory ? undefined : mediaStory);
  let showingMedia = $derived(!!separateCover && !demo.storyView.text);
  let articleVideo = $derived(articleStory && !showingMedia ? previewVideo(articleStory.videoUrl) : null);
  let videoLink = $derived(articleVideo?.type === 'link' ? articleVideo : undefined);
  let background = $derived(articleStory && !showingMedia && !articleVideo ? discoverVideo({ story: articleStory, publication: pub }) : undefined);
  let hasVideoLead = $derived((!!articleVideo && !videoLink) || !!background);
  let Sheets = $state.raw<typeof import('./components/Sheets.svelte').default | null>(null);
  let sheetsLoading: Promise<void> | undefined;
  $effect(() => {
    const kind = demo.sheet;
    document.dispatchEvent(new Event('demo-sheet-change'));
    if (kind && !Sheets && !sheetsLoading) {
      sheetsLoading = import('./components/Sheets.svelte').then(module => { Sheets = module.default; }).catch(() => {
        sheetsLoading = undefined;
        demo.sheet = null;
        notify('Couldn’t load the menu. Please try again.');
      });
    }
  });
  function showStoryText(text: boolean) {
    settleEditionTurn();
    if (!separateCover || demo.sheet || demo.storyView.text === text) return;
    if (!text) demo.storyView.scroll = window.scrollY;
    const key = navigationKey;
    void turnEdition(() => { demo.storyView.text = text; }, text ? 'backward' : 'forward', true, text ? demo.storyView.scroll : 0)
      .then(() => {
        if (navigationKey === key && !demo.sheet && demo.storyView.text === text) {
          document.querySelector<HTMLElement>(text ? '#article-title' : '#story-media-title')?.focus({ preventScroll: true });
        }
      });
  }
  function scrollPhotoStory(read: boolean) {
    window.scrollTo({ top: read ? photoArticleScrollTop() : 0, behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
    document.getElementById(read ? 'article-title' : 'story-media-title')?.focus({ preventScroll: true });
  }
  function storySwipe(direction: 'left' | 'right' | 'up' | 'down') {
    if (!separateCover) return false;
    if (direction === 'right' && showingMedia) showStoryText(true);
    else if (direction === 'left' && !showingMedia) showStoryText(false);
    else if (showingMedia && (direction === 'up' || direction === 'down')) move(direction === 'up' ? 1 : -1);
    else return false;
    return true;
  }
  function keydown(event: KeyboardEvent) {
    if (demo.sheet || event.defaultPrevented || demo.data.screen === 'network'
      || (event.target instanceof Element && event.target.closest('input,textarea,select,video,[contenteditable]'))) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      if (showingMedia) showStoryText(true);
      else move(1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (separateCover && !showingMedia) showStoryText(false);
      else move(-1);
    }
    if (showingMedia && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
      event.preventDefault();
      move(event.key === 'ArrowDown' ? 1 : -1);
    }
  }
  onMount(() => {
    resetReaderScroll();
    const beforeInstall = (event: Event) => { event.preventDefault(); demo.installPrompt = event as BeforeInstallPromptEvent; };
    const installed = () => { demo.installPrompt = null; demo.installed = true; notify('Installed. You can launch the demo from your Home Screen.'); };
    const registerWorker = () => {
      if (!readerContext.edition && 'serviceWorker' in navigator && import.meta.env.PROD) navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).then(registration => registration.update()).catch(() => {});
    };
    window.addEventListener('beforeinstallprompt', beforeInstall);
    window.addEventListener('appinstalled', installed);
    if (document.readyState === 'complete') registerWorker();
    else window.addEventListener('load', registerWorker, { once: true });
    const unregisterModelTools = registerModelTools();
    return () => {
      window.removeEventListener('beforeinstallprompt', beforeInstall);
      window.removeEventListener('appinstalled', installed);
      window.removeEventListener('load', registerWorker);
      unregisterModelTools();
    };
  });
</script>

<svelte:window onkeydown={keydown} />
{#if readerContext.preview}<PreviewTools />{/if}
<div class={`publication-shell publication-shell-${pub.theme || pub.id}`} class:cms-publication={!!pub.theme} class:article-layout={demo.data.screen === 'reader' && !isPartnerMoment()} class:story-media-open={showingMedia}
  style={`--publication-bg:${pub.color};--publication-ink:${pub.ink};--publication-brand:${pub.brand};--publication-accent:${pub.accent};--publication-brand-ink:${pub.brandInk};--shell-canvas:${pub.canvas};--shell-header:${pub.header};--shell-ink:${pub.headerInk || '#ffffff'};--edition-bg:${pub.color};--edition-ink:${pub.ink}`}
  style:--publication-headline={pub.typography?.headline} style:--publication-headline-weight={pub.typography ? pub.typography.headlineWeight ?? 700 : undefined}
  style:--publication-body={pub.typography?.body} style:--publication-ui={pub.typography?.ui}
  style:--publication-label={pub.typography?.label} use:readerGestures={storySwipe}>
  <Header />
  <main class="stage">
    <section class={`reader publication-${pub.theme || pub.id}`} class:paper-edition={paper} aria-label="Daily edition">
      {#if readerContext.preview?.live && !getStories().length}
        <div class="live-preview-empty"><span>Live preview</span><h1>Your edition starts here</h1><p>Add an article in the editor to see it here as you write.</p></div>
      {:else}
      {#if articleStory && hasVideoLead}
        {#key navigationKey}
          <ArticleVideoLead story={articleStory} video={articleVideo} {background} portrait={!!mediaStory && articleVideo?.type === 'file'} />
        {/key}
      {/if}
      {#if photoStory}
        {#key navigationKey}
          <StoryMedia story={photoStory} publication={pub} scrollToRead onread={() => scrollPhotoStory(true)} />
        {/key}
      {/if}
      {#if !showingMedia}<EditionJourney />{/if}
      {#key navigationKey}
        {#if demo.data.screen === 'complete'}<Complete />
        {:else if showingMedia && separateCover}
          <StoryMedia story={separateCover} publication={pub} onread={() => showStoryText(true)} />
        {:else}
          <Reader {hasVideoLead} {videoLink} photoCover={!!photoStory}
            onshowmedia={photoStory ? () => scrollPhotoStory(false) : separateCover ? () => showStoryText(false) : undefined} />
        {/if}
      {/key}
      {/if}
    </section>
  </main>
  {#if !showingMedia && canInstall()}<footer class="site-footer"><button class="install-button" onclick={install}><Icon name="install" /><span>{isIos() ? 'Add to Home Screen' : 'Install app'}</span></button></footer>{/if}
</div>
{#if Sheets}<Sheets />{:else if demo.sheet}<div class="sheet-loading" role="status">Loading…</div>{/if}
<Toast />
