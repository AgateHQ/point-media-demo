<script lang="ts">
  import { asset, type Story } from '../data';
  import { demo } from '../demo.svelte';
  import type { BackgroundVideoSource } from '../discover';
  import type { PreviewVideo } from '../readerMedia';
  import imageAssets from '../image-assets.json';
  import BackgroundVideo from './BackgroundVideo.svelte';
  import ResponsiveImage from './ResponsiveImage.svelte';
  import StoryVideo from './StoryVideo.svelte';

  let { story, video, background, portrait = false }: {
    story: Story;
    video: PreviewVideo | null;
    background?: BackgroundVideoSource;
    portrait?: boolean;
  } = $props();
  let title = $derived(story.title.replace(/\n/g, ' '));
  let poster = $derived.by(() => {
    const image = imageAssets[story.image as keyof typeof imageAssets];
    const variant = image?.variants.find(variant => variant.width >= 960);
    return variant ? asset(`optimized/${variant.file}`) : image ? asset(`${story.image}.jpg`) : story.image || undefined;
  });
</script>

<header class="article-video-lead article-head" class:portrait>
  <div class="article-video-surface">
    {#if video}
      <StoryVideo {video} title={`Video: ${title}`} {poster} paused={!!demo.sheet} />
    {:else if background}
      <ResponsiveImage class="article-video-poster" image={story.image} alt="" priority="high" />
      <BackgroundVideo source={background} title={`Background video for ${title}`} />
    {/if}
  </div>
  <div class="article-video-copy">
    <h1 id="article-title" tabindex="-1">{title}</h1>
  </div>
</header>

<style>
  .article-video-lead {
    position: relative;
    isolation: isolate;
    display: grid;
    align-items: end;
    width: 100%;
    min-height: clamp(16rem, 46svh, 24rem);
    container-type: inline-size;
    background: #111512;
  }
  .article-video-lead.portrait { min-height: clamp(18rem, 70svh, 39rem); }
  .article-video-surface { position: absolute; inset: 0; z-index: -1; overflow: hidden; container-type: size; }
  .article-video-surface :global(.article-video-poster) {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .article-video-surface :global(.story-video iframe) {
    width: max(100cqw, 177.78cqh);
    height: max(100cqh, 56.25cqw);
  }
  .portrait .article-video-surface :global(video.cms-story-video) { object-fit: cover; }
  .article-video-copy {
    --video-controls-space: 4.5rem;
    margin-top: 5rem;
    padding: 3rem clamp(16px, 5cqw, 24px) var(--video-controls-space);
    background: linear-gradient(180deg, transparent, #080a0ae8 calc(100% - var(--video-controls-space)), transparent calc(100% - var(--video-controls-space) + 14px));
    pointer-events: none;
  }
  .article-video-copy h1 {
    margin: 0;
    color: #fff;
    font-family: var(--article-title-font);
    font-size: clamp(1.75rem, 9cqw, 2.625rem);
    font-weight: var(--publication-headline-weight, 800);
    line-height: 1.05;
    letter-spacing: -.035em;
    text-wrap: balance;
    overflow-wrap: anywhere;
    text-shadow: 0 2px 12px #000b;
  }
</style>
