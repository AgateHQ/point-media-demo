<script lang="ts">
  import type { PreviewVideo } from '../readerMedia';
  let { video, title, poster, paused = false }: { video: PreviewVideo; title: string; poster?: string; paused?: boolean } = $props();
  let player = $state<HTMLVideoElement>();
  $effect(() => { if (paused) player?.pause(); });
</script>

{#if video.type === 'embed'}
  <iframe class="cms-story-video" src={video.url} title={title} allow="fullscreen; picture-in-picture" allowfullscreen></iframe>
{:else if video.type === 'file'}
  <!-- The uploaded video URL does not currently have a caption-track field. -->
  <!-- svelte-ignore a11y_media_has_caption -->
  <video bind:this={player} class="cms-story-video" src={video.url} {poster} aria-label={title} controls playsinline preload="metadata"></video>
{:else}
  <a class="cms-video-link" href={video.url} target="_blank" rel="noopener noreferrer">Watch video ↗</a>
{/if}

<style>
  .cms-story-video { display: block; width: 100%; height: 100%; border: 0; background: #111; }
  .cms-video-link { display: grid; width: 100%; height: 100%; place-items: center; color: var(--publication-brand); font: 700 1rem 'DM Sans', sans-serif; }
</style>
