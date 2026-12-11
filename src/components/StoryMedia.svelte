<script lang="ts">
  import { onMount } from 'svelte';
  import type { Publication, Story } from '../data';
  import { demo, getStories, move, storyIndex, toggleFavouritePublication } from '../demo.svelte';
  import { discoverVideo } from '../discover';
  import { reducedMotionPreference } from '../motion';
  import BackgroundVideo from './BackgroundVideo.svelte';
  import Icon from './Icon.svelte';
  import ResponsiveImage from './ResponsiveImage.svelte';

  let { story, publication, onread, scrollToRead = false }: {
    story: Story; publication: Publication; onread: () => void; scrollToRead?: boolean;
  } = $props();
  let index = $derived(storyIndex());
  let total = $derived(getStories().length);
  let title = $derived(story.title.replace(/\n/g, ' '));
  let hasTextMasthead = $derived(!!publication.typography?.masthead && !publication.logoUrl);
  let source = $derived(discoverVideo({ story, publication }));
  let favourite = $derived(demo.data.favouritePublicationIds.includes(publication.id));
  let autoplay = $state(false);
  let muted = $state(true);
  let playback = $state<'auto' | 'play' | 'pause'>('auto');
  let wantsPlayback = $derived(playback === 'play' || (playback === 'auto' && autoplay && !!source));

  onMount(() => {
    const motion = reducedMotionPreference();
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const update = () => { autoplay = !motion.matches && !connection?.saveData; };
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  });
</script>

<section class="story-media" class:branded={hasTextMasthead} class:scroll-cover={scrollToRead}
  aria-labelledby="story-media-title" data-story-id={story.id}>
  <div class="story-media-surface">
    <ResponsiveImage class="story-media-photo" image={story.image} alt={story.imageAlt || title}
      sizes="(max-height: 700px) 640px, 960px" priority="high" />
    {#if source}
      <BackgroundVideo {source} {title} {playback} {muted} />
    {/if}
  </div>

  <div class="story-media-top">
    <div class="story-media-progress" role="progressbar" aria-label="Article position in today’s edition"
      aria-valuemin={0} aria-valuemax={total} aria-valuenow={index + 1}
      style:grid-template-columns={`repeat(${total},minmax(0,1fr))`}>
      {#each Array(total) as _, step}
        <span class:reached={step <= index}></span>
      {/each}
    </div>
    <div class="story-media-meta">
      <span>{index + 1} of {total}{hasTextMasthead ? ' · Demo edition' : ''}</span>
      <div class="story-media-actions">
        {#if source}
          <button class="story-media-icon" type="button"
            aria-label={wantsPlayback ? 'Pause video' : 'Play video'}
            onclick={() => { playback = wantsPlayback ? 'pause' : 'play'; }}>
            {#if wantsPlayback}
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
            {:else}
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l12 7-12 7z" /></svg>
            {/if}
          </button>
          <button class="story-media-icon" type="button" aria-label={muted ? 'Unmute video' : 'Mute video'} onclick={() => { muted = !muted; }}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 9v6h4l5 4V5L8 9H4Z" />
              {#if muted}<path d="m17 10 4 4m0-4-4 4" />{:else}<path d="M17 9a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10" />{/if}
            </svg>
          </button>
        {/if}
        <button class="story-media-icon story-media-heart" type="button" aria-label={`Favourite ${publication.name}`}
          aria-pressed={favourite} onclick={() => toggleFavouritePublication(publication.id)}><Icon name="heart" /></button>
      </div>
    </div>
  </div>

  <div class="story-media-copy">
    {#if story.tag}<span class="story-media-tag">{story.tag}</span>{/if}
    <h1 id="story-media-title" tabindex="-1">{title}</h1>
    <nav class="story-media-nav" aria-label="Story navigation">
      <button class="story-media-icon story-media-previous" type="button" onclick={() => move(-1)}
        disabled={index === 0} aria-label="Previous story"><Icon /></button>
      <button class="story-media-read" class:scroll-down={scrollToRead} type="button" onclick={onread}>Read story <Icon /></button>
      <button class="story-media-icon" type="button" onclick={() => move(1)} aria-label="Next story"><Icon /></button>
    </nav>
    <p class="story-media-hint" class:scroll-hint={scrollToRead}>{scrollToRead ? 'Scroll down to read' : 'Swipe right to read'}</p>
  </div>
</section>

<style>
  .story-media {
    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 32px;
    min-height: max(410px, calc(100dvh - 72px));
    padding: 16px 20px max(20px, env(safe-area-inset-bottom));
    overflow: hidden;
    background: #111512;
    color: #fff;
    user-select: none;
  }
  .story-media-surface { position: absolute; inset: 0; z-index: -1; container-type: size; }
  .story-media-surface::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 2;
    background: linear-gradient(180deg, #07100dc9, transparent 27%, transparent 42%, #070a08b3 72%, #070a08f7);
    pointer-events: none;
  }
  .story-media-surface :global(.story-media-photo) {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
  }
  .story-media-surface :global(.story-video:not(.unavailable)) { display: block; z-index: 1; pointer-events: none; }
  .story-media-surface :global(.story-video iframe) {
    width: max(100cqw, 177.78cqh);
    height: max(100cqh, 56.25cqw);
  }
  .story-media-progress { display: grid; gap: 4px; }
  .story-media-progress span { height: 3px; border-radius: 3px; background: #ffffff60; }
  .story-media-progress .reached { background: #fff; }
  .story-media-meta { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 12px; font-size: .875rem; font-weight: 700; }
  .story-media-meta > span { padding: 5px 8px; border-radius: 4px; background: #070a08ad; }
  .story-media-actions, .story-media-nav { display: flex; align-items: center; gap: 10px; }
  .story-media-icon, .story-media-read {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    border: 1px solid #ffffff5c;
    border-radius: 6px;
    color: #fff;
    background: #070a08b8;
  }
  .story-media-icon { width: 44px; flex: 0 0 44px; }
  .story-media-icon :global(svg), .story-media-read :global(svg) { width: 19px; height: 19px; }
  .story-media-icon:disabled { opacity: .4; cursor: default; }
  .story-media-heart[aria-pressed=true] { background: var(--publication-brand); border-color: #fff; }
  .story-media-heart[aria-pressed=true] :global(svg) { fill: currentColor; }
  .story-media-previous :global(svg) { transform: rotate(180deg); }
  .story-media-tag {
    display: inline-block;
    max-width: 100%;
    padding: 6px 9px;
    border-radius: 4px;
    color: #fff;
    background: var(--publication-brand);
    font-family: var(--publication-label, inherit);
    font-size: .8125rem;
    font-weight: 800;
  }
  .story-media h1 {
    margin: 12px 0 20px;
    font-family: var(--publication-headline, 'Manrope', sans-serif);
    font-size: clamp(1.875rem, 10cqw, 2.875rem);
    font-weight: var(--publication-headline-weight, 800);
    line-height: 1.06;
    letter-spacing: -.045em;
    text-wrap: balance;
    overflow-wrap: anywhere;
    text-shadow: 0 2px 12px #000b;
  }
  .story-media h1:focus { outline: none; }
  .story-media-read { flex: 1; padding: 8px 12px; color: #131712; background: #fff; font-size: 1rem; font-weight: 800; }
  .story-media-read.scroll-down :global(svg) { transform: rotate(90deg); }
  .branded .story-media-read { color: var(--publication-brand-ink); background: var(--publication-accent); }
  .story-media-hint { margin: 10px 0 0; color: #fff; font-size: .875rem; text-align: center; }
  @media (pointer: fine) { .story-media-hint:not(.scroll-hint) { display: none; } }
</style>
