<script lang="ts">
  import { onMount, untrack } from 'svelte';
  import { demo, currentPub, getStories, storyIndex, isPartnerMoment, pubExpanded, pubCollected, halfwayProgress, collect, home, claim, move, openSheet, toggleFavouritePublication } from '../demo.svelte';
  import { articlePreview, storySections, readerContext } from '../data';
  import { discoverVideo } from '../discover';
  import { richTextPreview } from '../editionContent';
  import imageAssets from '../image-assets.json';
  import { readerIsAtBottom } from '../gestures';
  import { reducedMotionPreference } from '../motion';
  import Icon from './Icon.svelte';
  import BackgroundVideo from './BackgroundVideo.svelte';
  import ScrollUnlock from './ScrollUnlock.svelte';
  import ResponsiveImage from './ResponsiveImage.svelte';
  import EditionCard from './EditionCard.svelte';
  import HalfwayMoment from './HalfwayMoment.svelte';
  import FinalArticleMoment from './FinalArticleMoment.svelte';
  import ArticleRichText from './ArticleRichText.svelte';
  import StoryVideo from './StoryVideo.svelte';
  import NewsletterSignup from './NewsletterSignup.svelte';

  let { onshowmedia }: { onshowmedia?: () => void } = $props();
  let pub = $derived(currentPub());
  let isFavourite = $derived(demo.data.favouritePublicationIds.includes(pub.id));
  let index = $derived(storyIndex());
  let story = $derived(getStories()[index]);
  let ad = $derived(isPartnerMoment());
  let expanded = $derived(pubExpanded().includes(story.id));
  let collected = $derived(pubCollected().includes(story.id));
  let collectedCount = $derived(getStories().filter(item => pubCollected().includes(item.id)).length);
  let finalArticle = $derived(!ad && index === getStories().length - 1);
  let halfway = $derived(halfwayProgress());
  const halfwayOnArrival = untrack(() => halfway.reached);
  const rewardOnArrival = untrack(() => demo.data.reward);
  let pauseForHalfway = $derived(!ad && index === halfway.target - 1 && halfway.reached && !halfwayOnArrival);
  let backgroundVideo = $derived(ad || story.videoUrl ? undefined : discoverVideo({ story, publication: pub }));
  let hasVideo = $derived(!!story.videoUrl || !!backgroundVideo);
  let parts = $derived((expanded ? story.expandedBody : articlePreview(story, pub.previewRatio)).split('\n\n'));
  let newsletterPosition = $derived(Math.ceil((parts.length + 1) / 2));
  let section = $derived(storySections[story.id] || 'News');
  let date = $derived(story.richText ? story.date : story.date || '2026-09-16');
  let dateLabel = $derived(date && Number.isFinite(Date.parse(date))
    ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date))
    : 'Edition date not set');

  onMount(() => {
    if (!ad || demo.data.reward) return;
    const motion = reducedMotionPreference();
    let timer = 0;
    const finishReward = () => {
      if (timer) window.clearTimeout(timer);
      timer = 0;
      claim();
    };
    const motionChanged = () => { if (motion.matches) finishReward(); };
    motion.addEventListener('change', motionChanged);
    timer = window.setTimeout(finishReward, motion.matches ? 0 : 700);
    return () => {
      if (timer) window.clearTimeout(timer);
      motion.removeEventListener('change', motionChanged);
    };
  });

  $effect(() => {
    if (readerContext.preview?.live) return;
    if ((ad ? !demo.data.reward : !expanded) || pauseForHalfway) return;
    let frame = 0;
    let timer = 0;
    const clearTimer = () => { if (timer) window.clearTimeout(timer); timer = 0; };
    const update = () => {
      frame = 0;
      if (demo.sheet || !readerIsAtBottom()) { clearTimer(); return; }
      if (!ad) collect(story.id);
      // The last story ends at a deliberate finish line. The reader chooses
      // when to open the unlocked preview instead of being hurried into it.
      if (finalArticle) { clearTimer(); return; }
      // Let a newly earned midpoint breathe. Continue, swipe, and arrow-key
      // navigation remain available; revisits keep normal auto-advancement.
      if (pauseForHalfway) { clearTimer(); return; }
      if (!timer) timer = window.setTimeout(() => {
        timer = 0;
        if (!demo.sheet && readerIsAtBottom()) move(1);
      }, ad ? 2600 : 1800);
    };
    const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    document.addEventListener('demo-sheet-change', requestUpdate);
    requestUpdate();
    return () => {
      clearTimer();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      document.removeEventListener('demo-sheet-change', requestUpdate);
    };
  });
</script>

{#snippet articleMedia()}
  <figure class="article-figure" class:article-video-lead={hasVideo} class:article-publisher-video={onshowmedia && hasVideo}>
    <div class="article-media">
      {#if story.videoUrl}<StoryVideo url={story.videoUrl} title={`Video: ${story.title.replace(/\n/g, ' ')}`} paused={!!onshowmedia && !!demo.sheet} />{:else}
      <ResponsiveImage class={`article-image${backgroundVideo ? ' video-fallback' : ''}`} image={story.image as keyof typeof imageAssets}
        alt={story.imageAlt || story.title.replace(/\n/g, ' ')} sizes="(max-width: 430px) calc(100vw - 42px), 388px" priority="high" />
      {#if backgroundVideo}<BackgroundVideo source={backgroundVideo} title={`Background video for ${story.title.replace('\n', ' ')}`} />{/if}
      {/if}
    </div>
    <figcaption>
      <span>{section} · {pub.name}</span>
      {#if story.imageCredit && !hasVideo}
        <span class="article-photo-credit">
          Photo by {story.imageCredit.author} · Resized ·
          <a href={story.imageCredit.url} target="_blank" rel="noopener noreferrer">{story.imageCredit.title}</a> ·
          <a href={story.imageCredit.licenceUrl} target="_blank" rel="noopener noreferrer">{story.imageCredit.licence}</a>
        </span>
      {:else}
        <span>{hasVideo ? 'Video' : story.richText ? story.imageAlt || '' : 'Photo: Alexander London'}</span>
      {/if}
    </figcaption>
  </figure>
{/snippet}

{#if ad}
  <section class="story-visual sponsored-visual">
    <ResponsiveImage class="story-image" image="20260603-R0000419" alt="Sponsored content" priority="high" />
    <div class="image-shade"></div>
    <div class="reader-top">
      <div class="reader-meta"><button onclick={home} aria-label="Back to first article" class="back-arrow"><Icon /></button><span>PARTNER MOMENT</span></div>
    </div>
    <div class="story-visual-copy"><span class="pill">SPONSORED</span><h1>Good nights.<br /><em>Good rewards.</em></h1><span class="story-scroll-cue" aria-hidden="true"><Icon /></span></div>
  </section>
  <article class="story-content sponsored">
    <p>Your next great night starts with a little something back. Enjoy 10p on us, straight to your wallet.</p>
    <div class="reward-status" class:reward-received={demo.data.reward} class:reward-celebrate={demo.data.reward && !rewardOnArrival}
      aria-live="polite" aria-atomic="true" style={`--reward-accent:${pub.accent}`}>
      <span class="reward-status-seal" aria-hidden="true">
        {#if demo.data.reward}<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m4.5 10 3.5 3.5 7.5-7.5" /></svg>{:else}<span></span>{/if}
      </span>
      <span class="reward-status-copy"><small>{demo.data.reward ? 'Partner reward received' : 'Partner reward'}</small><strong>{demo.data.reward ? 'Added to your wallet' : 'Preparing your credit'}</strong></span>
      <span class="reward-status-amount">{demo.data.reward ? '+10p' : '10p'}</span>
      <span class="reward-status-track" aria-hidden="true"><i></i></span>
    </div>
    <small>A fictional partner. A simulated reward. No purchase needed.</small>
  </article>
{:else}
  <article class="story-content article-page" class:expanded data-story-id={story.id}>
    {#if onshowmedia && hasVideo}{@render articleMedia()}{/if}
    <div class="article-tools">
      {#if onshowmedia}
        <button onclick={onshowmedia} class="article-back article-media-back">
          <Icon /><span>{hasVideo ? 'Back to video' : 'Back to photo'}</span>
        </button>
      {:else}
        <button onclick={home} class="article-back" aria-label="Back to first article"><Icon /><span>First article</span></button>
      {/if}
      {#if readerContext.variant === 'real-publishers'}
        <button class="article-set-button publisher-favourite" onclick={() => toggleFavouritePublication(pub.id)}
          aria-label={`Favourite ${pub.name}`} aria-pressed={isFavourite}>
          <Icon name="heart" /><span>Favourite</span>
        </button>
      {/if}
      <button class="article-set-button" onclick={() => openSheet('collection')} aria-label={`View your daily set, ${collectedCount} of ${getStories().length} cards collected`}>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="3" y="3" width="5" height="6" rx=".5" /><rect x="12" y="3" width="5" height="6" rx=".5" /><rect x="3" y="12" width="5" height="5" rx=".5" /><rect x="12" y="12" width="5" height="5" rx=".5" /></svg>
        <span>Your set</span><strong>{collectedCount} / {getStories().length}</strong>
      </button>
    </div>
    <EditionCard {story} number={index + 1} total={getStories().length} {collected}>
    {#if hasVideo && !onshowmedia}{@render articleMedia()}{/if}
    <header class="article-head">
      {#if onshowmedia && !hasVideo && !story.imageCredit}
        <button class="article-media-preview" onclick={onshowmedia} aria-label="Open full-size photo">
          <ResponsiveImage class="article-media-thumbnail" image={story.image} alt="" sizes="84px" />
        </button>
      {/if}
      <div class="article-kicker">
        <span class="article-label">{#if pub.id === 'the-scoop'}<span aria-hidden="true">★</span>{/if}{story.tag}</span>
        <span class="article-section">{section}</span>
      </div>
      <h1 tabindex="-1">{story.title.replace(/\n/g, ' ')}</h1>
      {#if story.subtitle}<p class="standfirst">{story.subtitle}</p>{/if}
      <div class="article-byline">
        <span>
          <strong>By {story.author || (readerContext.variant === 'real-publishers' ? 'Axate' : `${pub.name} team`)}</strong>
          <span class="byline-desk"> · {story.source ? 'News summary' : readerContext.variant === 'real-publishers' ? 'Demo story' : story.authorRole || section}</span>
        </span>
        <time datetime={date}>{dateLabel}</time>
      </div>
    </header>
    {#if !hasVideo && (!onshowmedia || story.imageCredit)}{@render articleMedia()}{/if}
    </EditionCard>
    <div class="article-copy">
      {#if story.richText}
        <ArticleRichText document={expanded ? story.richText : richTextPreview(story.richText, pub.previewRatio)}>
          {#snippet midpoint()}<NewsletterSignup publication={pub} />{/snippet}
        </ArticleRichText>
      {:else}
      <p class="article-lede">{story.body}</p>
      {#if newsletterPosition === 1}<NewsletterSignup publication={pub} />{/if}
      {#each parts as paragraph, i (i)}
        <p class="body-copy">{paragraph}</p>
        {#if i === 0 && story.takeaway}<aside class="article-pullquote" aria-label="The takeaway"><p>{story.takeaway}</p></aside>{/if}
        {#if i === 1 && parts.length > 2}<div class="ad-block article-ad"><span>Advertisement</span></div>{/if}
        {#if i + 2 === newsletterPosition}<NewsletterSignup publication={pub} />{/if}
      {/each}
      {/if}
      {#if story.source}
        <p class="article-source"><a href={story.source.url} target="_blank" rel="noopener noreferrer">Read the full report at {story.source.name} ↗</a></p>
      {/if}
    </div>
    {#if !expanded}<ScrollUnlock storyId={story.id} accent={pub.brand} />{/if}
    {#if finalArticle}
      <FinalArticleMoment storyId={story.id} {collected} />
    {:else if index === halfway.target - 1}
      <HalfwayMoment progress={halfway} />
    {:else}
    <div class="article-collection-receipt" class:receipt-collected={collected}>
      <span class="receipt-mark" aria-hidden="true">{#if collected}<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m4.5 10 3.5 3.5 7.5-7.5" /></svg>{:else}{String(index + 1).padStart(2, '0')}{/if}</span>
      <div class="receipt-copy" aria-live="polite" aria-atomic="true"><strong>{collected ? 'One more perspective, collected.' : 'A story worth keeping.'}</strong><span>{collected ? `Card ${String(index + 1).padStart(2, '0')} is in your daily set.` : 'Finish the full story to add this card to your set.'}</span></div>
      <button onclick={() => openSheet('collection')}>View your set</button>
    </div>
    {/if}
  </article>
{/if}
