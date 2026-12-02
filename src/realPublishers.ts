import { mount } from 'svelte';
import { publications, readerContext, stories, type Publication, type Story } from './data';
import { publicationTheme } from './publicationTheme';
import { sunStories } from './sunStories';
import './style.css';

const logos = '/publisher-logos';
const clipFolders: Partial<Record<string, string>> = {
  'daily-mail': 'daily-mail',
  'the-sun': 'sun',
  'the-times': 'times',
};
const clipFiles = import.meta.glob<string>('../videos/*/web/*.mp4', { eager: true, import: 'default', query: '?url' });
const clipPaths = Object.keys(clipFiles).sort();
const realPublishers: (Omit<Publication, 'storyOrder'> & { storyOrder: (number | Story)[] })[] = [
  {
    ...publicationTheme('#004db3'),
    id: 'daily-mail', name: 'Daily Mail', subtitle: 'News, features and entertainment',
    header: '#ffffff', headerInk: '#1d1d1b',
    logoUrl: `${logos}/daily-mail.svg`,
    storyOrder: [0, 47, 35, 36, 53, 54, 45, 37, 55, 29, 31], previewRatio: .4,
  },
  {
    ...publicationTheme('#052962'),
    id: 'the-guardian', name: 'The Guardian', subtitle: 'News, culture and the environment',
    logoUrl: `${logos}/the-guardian.svg`,
    mastheadLogoUrl: `${logos}/the-guardian-white.svg`,
    iconUrl: `${logos}/the-guardian-icon.svg`,
    storyOrder: [27, 23, 44, 46, 20, 21, 10, 1, 12, 28, 30, 4], previewRatio: .5,
  },
  {
    ...publicationTheme('#eb1701'),
    id: 'the-sun', name: 'The Sun', subtitle: 'News, sport and entertainment',
    headerInk: '#ffffff',
    logoUrl: `${logos}/the-sun.png`,
    storyOrder: [...sunStories, 2, 16, 19, 43, 7, 34, 14, 11], previewRatio: .3,
  },
  {
    ...publicationTheme('#202020'),
    id: 'the-times', name: 'The Times', subtitle: 'News, business and culture',
    header: '#ffffff', headerInk: '#202020',
    logoUrl: `${logos}/the-times.png`,
    storyOrder: [5, 24, 25, 26, 38, 39, 41, 42, 48, 49, 50, 51], previewRatio: .6,
  },
  {
    ...publicationTheme('#153c3b'),
    id: 'good-housekeeping', name: 'Good Housekeeping', subtitle: 'Home, food and lifestyle',
    header: '#ffffff', headerInk: '#121212',
    logoUrl: `${logos}/good-housekeeping.svg`,
    iconUrl: `${logos}/good-housekeeping-icon.png`,
    storyOrder: [3, 8, 9, 22, 13, 15, 6, 18, 32, 33], previewRatio: .4,
  },
];

const editionStories: Story[] = [];
const editions: Publication[] = realPublishers.map(publication => {
  const folder = clipFolders[publication.id];
  const clips = folder ? clipPaths
    .filter(path => path.startsWith(`../videos/${folder}/web/`))
    .map(path => new URL(clipFiles[path], window.location.origin).href) : [];
  let nextClip = 0;
  const storyOrder = publication.storyOrder.map(entry => {
    const story = typeof entry === 'number' ? stories[entry] : entry;
    const videoUrl = story.videoUrl && clips.length ? clips[nextClip++ % clips.length] : undefined;
    const storyIndex = editionStories.length;
    editionStories.push({ ...story, videoUrl });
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
