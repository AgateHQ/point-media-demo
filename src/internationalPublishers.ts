import type { Publication } from './data';
import { publicationTheme } from './publicationTheme';

const serif = "'Source Serif 4', Georgia, serif";
const display = "'Playfair Display', Georgia, serif";
const bodoni = "'Bodoni Moda', Didot, Georgia, serif";
const blackletter = "UnifrakturMaguntia, 'Old English Text MT', Georgia, serif";
const sans = 'Arial, Helvetica, sans-serif';
const condensed = "'Barlow Condensed', 'Arial Narrow', sans-serif";
const franklin = "'Franklin Gothic', 'Franklin Gothic Medium', 'Libre Franklin', Arial, sans-serif";
const nineTypography = { headline: 'Newsreader, Georgia, serif', body: serif, ui: sans };
const nineFeaturesTypography = { ...nineTypography, coverHeadline: display };
const reutersFont = "Knowledge, 'Source Sans 3', Arial, sans-serif";
const suecaSans = "'Sueca Sans', 'Source Sans 3', Arial, sans-serif";

export const internationalPublishers: Publication[] = [
  {
    ...publicationTheme('#da1a32'),
    id: 'the-globe-and-mail', name: 'The Globe and Mail', subtitle: 'Canadian news, business and ideas',
    typography: {
      masthead: "'Pratt Nova', Pratt, Bitter, Georgia, serif",
      headline: "'Pratt Nova', Pratt, Newsreader, Georgia, serif",
      body: `'Pratt Nova', Pratt, ${serif}`,
      ui: "'Globe and Mail Sans', 'Sense & Sensibility', 'Source Sans 3', Arial, sans-serif",
    },
    storyOrder: [37, 27, 47, 25, 46, 24, 39, 36, 44, 21], previewRatio: .5,
  },
  {
    ...publicationTheme('#0063a6'),
    id: 'toronto-star', name: 'Toronto Star', subtitle: 'Toronto news, culture and civic life',
    typography: {
      masthead: "'Chronicle Display', Newsreader, Georgia, serif",
      mastheadWeight: 800,
      headline: "'Chronicle Display', Newsreader, Georgia, serif",
      body: `'Chronicle Text', ${serif}`,
      ui: sans,
    },
    storyOrder: [44, 5, 45, 16, 27, 25, 39, 8, 41, 22], previewRatio: .45,
  },
  {
    ...publicationTheme('#121212'),
    id: 'the-new-york-times', name: 'The New York Times', subtitle: 'News, culture and ideas',
    header: '#ffffff', headerInk: '#121212',
    typography: {
      masthead: blackletter, mastheadWeight: 400,
      headline: "'NYT Cheltenham', Cheltenham, 'Libre Baskerville', Georgia, serif",
      body: `'NYT Imperial', ${serif}`,
      ui: `'NYT Franklin', ${franklin}`,
    },
    storyOrder: [38, 27, 45, 23, 20, 26, 1, 46, 6, 15], previewRatio: .5,
  },
  {
    ...publicationTheme('#1955a5'),
    id: 'the-washington-post', name: 'The Washington Post', subtitle: 'Politics, policy and public life',
    header: '#111111', headerInk: '#ffffff',
    typography: {
      masthead: blackletter, mastheadWeight: 400,
      headline: `Postoni, ${bodoni}`,
      body: 'Postroman, Georgia, serif',
      ui: franklin,
    },
    storyOrder: [25, 45, 44, 46, 27, 38, 47, 2, 14, 30], previewRatio: .5,
  },
  {
    ...publicationTheme('#9e1b34'),
    id: 'the-boston-globe', name: 'The Boston Globe', subtitle: 'Boston, New England and beyond',
    header: '#ffffff', headerInk: '#171717',
    typography: {
      masthead: blackletter, mastheadWeight: 400,
      headline: "'Miller Headline', Newsreader, Georgia, serif",
      body: `'Miller Text', ${serif}`,
      ui: "'Benton Sans', 'Libre Franklin', Arial, sans-serif",
    },
    storyOrder: [39, 24, 44, 40, 5, 25, 4, 9, 46, 11], previewRatio: .5,
  },
  {
    ...publicationTheme('#d71920'),
    id: 'politico', name: 'POLITICO', subtitle: 'Power, politics and policy',
    header: '#ffffff', headerInk: '#c8171e',
    typography: {
      masthead: condensed, mastheadWeight: 800,
      headline: 'Jubilat, Bitter, Georgia, serif', headlineWeight: 800,
      body: 'Georgia, serif',
      ui: 'Archivo, Arial, sans-serif',
    },
    storyOrder: [45, 25, 46, 27, 44, 26, 48, 51, 50, 28], previewRatio: .5,
  },
  {
    ...publicationTheme('#005c87'),
    id: 'the-wall-street-journal', name: 'The Wall Street Journal', subtitle: 'Business, markets and the economy',
    header: '#ffffff', headerInk: '#111111',
    typography: {
      masthead: bodoni,
      headline: 'Escrow, Newsreader, Georgia, serif',
      body: `Exchange, ${serif}`,
      ui: 'Retina, Archivo, Arial, sans-serif',
    },
    storyOrder: [47, 51, 26, 48, 49, 34, 50, 24, 35, 25], previewRatio: .45,
  },
  {
    ...publicationTheme('#e31f26'),
    id: 'the-atlantic', name: 'The Atlantic', subtitle: 'Ideas, culture and public life',
    header: '#ffffff', headerInk: '#161616',
    typography: {
      masthead: `Atlantic, ${bodoni}`, mastheadStyle: 'italic',
      headline: `Atlantic, ${display}`, headlineWeight: 600,
      body: serif,
      ui: 'Archivo, Arial, sans-serif',
    },
    storyOrder: [23, 15, 27, 38, 4, 7, 39, 13, 46, 1], previewRatio: .45,
  },
  {
    ...publicationTheme('#e00034'),
    id: 'new-york-magazine', name: 'New York Magazine', subtitle: 'City life, culture and style',
    header: '#ffffff', headerInk: '#171717',
    typography: {
      masthead: display, mastheadStyle: 'italic',
      headline: 'Egyptienne, Bitter, Georgia, serif',
      body: `Miller, 'Miller Text', ${serif}`,
      ui: sans,
    },
    storyOrder: [20, 8, 55, 10, 22, 1, 4, 47, 13, 11], previewRatio: .45,
  },
  {
    ...publicationTheme('#ff8000'),
    id: 'reuters', name: 'Reuters', subtitle: 'World news, business and markets',
    header: '#171717', headerInk: '#ffffff',
    typography: { masthead: reutersFont, mastheadWeight: 800, headline: reutersFont, body: reutersFont, ui: reutersFont },
    storyOrder: [46, 27, 45, 25, 47, 34, 41, 44, 51, 37], previewRatio: .55,
  },

  // Nine Publishing's national and metro news brands, plus four features titles.
  {
    ...publicationTheme('#0a1633'),
    id: 'the-sydney-morning-herald', name: 'The Sydney Morning Herald', subtitle: 'Sydney news, culture and public life',
    header: '#ffffff', headerInk: '#0a1633',
    typography: { ...nineTypography, masthead: display },
    storyOrder: [14, 27, 25, 46, 21, 5, 45, 4, 11, 44], previewRatio: .5,
  },
  {
    ...publicationTheme('#d4162e'),
    id: 'the-age', name: 'The Age', subtitle: 'Melbourne news, culture and sport',
    header: '#0a1633', headerInk: '#ffffff',
    typography: { ...nineTypography, masthead: bodoni, mastheadWeight: 800 },
    storyOrder: [10, 39, 25, 40, 47, 20, 27, 44, 17, 8], previewRatio: .5,
  },
  {
    ...publicationTheme('#0f6cc9'),
    id: 'the-australian-financial-review', name: 'The Australian Financial Review', subtitle: 'Business, markets and finance',
    header: '#ffffff', headerInk: '#0f6cc9',
    typography: {
      masthead: suecaSans, mastheadWeight: 800,
      headline: 'Sueca, Newsreader, Georgia, serif',
      body: `Sueca, ${serif}`,
      ui: suecaSans,
    },
    storyOrder: [51, 47, 26, 50, 49, 48, 24, 31, 35, 34], previewRatio: .45,
  },
  {
    ...publicationTheme('#69e8ff'),
    id: 'brisbane-times', name: 'Brisbane Times', subtitle: 'Queensland news, community and sport',
    header: '#262626', headerInk: '#69e8ff',
    typography: { ...nineTypography, masthead: sans, mastheadWeight: 800 },
    storyOrder: [16, 25, 46, 27, 45, 2, 44, 43, 8, 21], previewRatio: .5,
  },
  {
    ...publicationTheme('#fc8749'),
    id: 'watoday', name: 'WAtoday', subtitle: 'Perth and Western Australian news',
    header: '#0a1633', headerInk: '#ffffff',
    typography: { ...nineTypography, masthead: sans, mastheadWeight: 800 },
    storyOrder: [36, 46, 27, 25, 44, 41, 17, 19, 22, 11], previewRatio: .5,
  },
  {
    ...publicationTheme('#dbbb68'),
    id: 'good-food', name: 'Good Food', subtitle: 'Cooking, dining and food culture',
    header: '#232323', headerInk: '#dbbb68',
    typography: { ...nineFeaturesTypography, masthead: serif, mastheadWeight: 800 },
    storyOrder: [22, 47, 8, 9, 11, 3, 54, 24, 6, 20], previewRatio: .5,
  },
  {
    ...publicationTheme('#232323'),
    id: 'traveller', name: 'Traveller', subtitle: 'Destinations and travel inspiration',
    header: '#ffffff', headerInk: '#111111',
    typography: { ...nineFeaturesTypography, masthead: bodoni, mastheadWeight: 800 },
    storyOrder: [6, 21, 20, 8, 23, 37, 36, 14, 25, 3], previewRatio: .5,
  },
  {
    ...publicationTheme('#161616'),
    id: 'good-weekend', name: 'Good Weekend', subtitle: 'Features, profiles and culture',
    header: '#ffffff', headerInk: '#111111',
    typography: { ...nineFeaturesTypography, masthead: sans, mastheadWeight: 800 },
    storyOrder: [21, 38, 39, 36, 1, 4, 15, 5, 11, 7], previewRatio: .5,
  },
  {
    ...publicationTheme('#202020'),
    id: 'sunday-life', name: 'Sunday Life', subtitle: 'Wellbeing, style and everyday life',
    header: '#ffffff', headerInk: '#111111',
    typography: { ...nineFeaturesTypography, masthead: display, mastheadStyle: 'italic' },
    storyOrder: [3, 9, 13, 18, 22, 6, 15, 11, 20, 21], previewRatio: .5,
  },
];
