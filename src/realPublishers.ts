import { mount } from 'svelte';
import { publications, readerContext, stories, type Publication, type Story } from './data';
import { goodHousekeepingStories } from './goodHousekeepingStories';
import { realPublisherCatalog } from './realPublisherCatalog';
import { realPublisherStoryCopy } from './realPublisherStoryCopy';
import { sunStories } from './sunStories';
import './style.css';

const clipFolders: Partial<Record<string, string>> = {
  'daily-mail': 'daily-mail',
  'the-sun': 'sun',
  'the-times': 'times',
};
const clipFiles = import.meta.glob<string>('../videos/*/web/*.mp4', { eager: true, import: 'default', query: '?url' });
const clipPaths = Object.keys(clipFiles).sort();
const leadStories: Partial<Record<string, Story[]>> = {
  'the-sun': sunStories,
  'good-housekeeping': goodHousekeepingStories,
};

const editionStories: Story[] = [];
const editions: Publication[] = realPublisherCatalog.map(publication => {
  const folder = clipFolders[publication.id];
  const clips = folder ? clipPaths
    .filter(path => path.startsWith(`../videos/${folder}/web/`))
    .map(path => new URL(clipFiles[path], window.location.origin).href) : [];
  let nextClip = 0;
  const publisherStories = [...(leadStories[publication.id] ?? []), ...publication.storyOrder.map(index => stories[index])];
  const publisherCopy = realPublisherStoryCopy[publication.id];
  const storyOrder = publisherStories.map(story => {
    const videoUrl = story.videoUrl && clips.length ? clips[nextClip++ % clips.length] : undefined;
    const [title, subtitle] = publisherCopy?.[story.id] ?? [story.title, story.subtitle];
    const storyIndex = editionStories.length;
    editionStories.push({ ...story, title, subtitle, videoUrl });
    return storyIndex;
  });
  return { ...publication, storyOrder };
});

stories.splice(0, stories.length, ...editionStories);
publications.splice(0, publications.length, ...editions);
readerContext.publicationId = editions[0].id;
readerContext.variant = 'real-publishers';

// Load the reader after choosing its publication catalogue and storage keys.
void import('./App.svelte').then(({ default: App }) => {
  mount(App, { target: document.querySelector<HTMLDivElement>('#app')! });
});
