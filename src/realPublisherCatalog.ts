import type { Publication } from './data';
import { internationalPublishers } from './internationalPublishers';
import { publicationTheme } from './publicationTheme';

const logos = '/publisher-logos';
export const realPublisherCatalog: Publication[] = [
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
    storyOrder: [2, 16, 19, 43, 7, 34, 14, 11], previewRatio: .3,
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
    storyOrder: [22, 13, 15, 6, 18, 32, 33], previewRatio: .4,
  },
  ...internationalPublishers,
];
