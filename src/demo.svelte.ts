import { publications, stories, legacyPublicationIds, storySections, readerContext } from './data';
import { editionNavigation } from './editionContent';
import { photoArticleScrollTop, settleEditionTurn, turnEdition } from './editionNavigation';
import { readerRuntime } from './readerRuntime.svelte';
import { resetNewsletters } from './newsletter.svelte';

export interface State {
  paid: boolean;
  balance: number;
  unlockSpend: number;
  position: number;
  visited: Record<string, string[]>;
  reward: boolean;
  screen: 'reader' | 'complete' | 'network';
  expanded: Record<string, string[]>;
  collected: Record<string, string[]>;
  completed: string[];
  readingDays: string[];
  favouritePublicationIds: string[];
  publication: string;
}
export interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}
export type SheetKind = 'discover' | 'network' | 'wallet' | 'install' | 'collection';
const storageKey = readerContext.edition
  ? `the-point-${readerContext.preview ? 'preview' : 'publication'}-edition-${readerContext.edition.id}`
  : readerContext.variant === 'real-publishers' ? 'the-point-real-publishers-v1' : 'the-point-demo-v3';
const publicFavouritesKey = 'the-point-publication-favourites-v1';
const publicReader = readerContext.edition?.mode === 'publication';
export const editionPrice = 20;
// Keep the partner content and its saved position available for a later return.
export const partnerMomentEnabled = false;
function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
function localDay(offset: number) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offset);
  return date;
}
function starterReadingDays() { return [-3, -2, -1].map(offset => localDateKey(localDay(offset))); }
export const fresh = (): State => ({ paid: true, balance: 100, unlockSpend: 0, position: 0, visited: {}, reward: false, screen: 'reader', expanded: {}, collected: {}, completed: [], readingDays: starterReadingDays(), favouritePublicationIds: [], publication: readerContext.publicationId });

function isStoryMap(value: unknown): value is Record<string, string[]> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
    && Object.values(value).every(ids => Array.isArray(ids) && ids.every(id => typeof id === 'string'));
}
function isReadingDays(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(day => typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day));
}
function restore(): State {
  if (readerContext.preview?.live) return fresh();
  try {
    const s = JSON.parse(localStorage.getItem(storageKey) || sessionStorage.getItem(storageKey) || 'null');
    const hadReadingDays = isReadingDays(s?.readingDays);
    if (s && !hadReadingDays) s.readingDays = starterReadingDays();
    if (s && typeof s.publication === 'string') s.publication = legacyPublicationIds[s.publication] || s.publication;
    if (s && isStoryMap(s.visited) && isStoryMap(s.expanded)) {
      // Existing saves keep their reading progress; cards are earned from here on.
      s.collected = isStoryMap(s.collected) ? s.collected : {};
      for (const field of ['visited', 'expanded', 'collected']) {
        for (const [oldId, newId] of Object.entries(legacyPublicationIds)) {
          if (s[field][oldId]) {
            s[field][newId] = [...new Set([...(s[field][newId] || []), ...s[field][oldId]])];
            delete s[field][oldId];
          }
        }
      }
      // Keep historical article charges in the wallet receipt, then carry each
      // existing purchase over to the whole edition without another charge.
      if (!Number.isInteger(s.unlockSpend) || s.unlockSpend < 0) {
        s.unlockSpend = publications.reduce((total, publication) => total + publication.storyOrder
          .filter(index => s.expanded[publication.id]?.includes(stories[index].id)).length * editionPrice, 0);
      }
      for (const publication of publications) {
        const ids = publication.storyOrder.map(index => stories[index].id);
        if (ids.some(id => s.expanded[publication.id]?.includes(id))) s.expanded[publication.id] = ids;
      }
      // Before completion was stored explicitly, the edition XP rule used a
      // fully visited issue. Preserve that earned credit when upgrading.
      s.completed = Array.isArray(s.completed)
        ? [...new Set(s.completed.filter((id: unknown) => typeof id === 'string' && publications.some(p => p.id === id)))]
        : publications.filter(publication => publication.storyOrder
          .every(index => s.visited[publication.id]?.includes(stories[index].id))).map(publication => publication.id);
    }
    // A shorter edition should resume on its last page without resetting the wallet or history.
    const savedPublication = publications.find(publication => publication.id === s?.publication);
    if (savedPublication && Number.isInteger(s.position) && s.position >= 0) {
      s.position = Math.min(s.position, editionNavigation(savedPublication.storyOrder.length).last);
    }
    if (s && typeof s.paid === 'boolean' && typeof s.reward === 'boolean'
      && Number.isFinite(s.balance) && Number.isInteger(s.position) && s.position >= 0
      && s.position <= editionNavigation(publications.find(p => p.id === s.publication)?.storyOrder.length || 0).last
      && isStoryMap(s.visited) && isStoryMap(s.expanded) && Array.isArray(s.completed)
      && s.completed.every((id: unknown) => typeof id === 'string' && publications.some(p => p.id === id))
      && isReadingDays(s.readingDays)
      && ['cover', 'reader', 'complete', 'network'].includes(s.screen)
      && publications.some(p => p.id === s.publication)) {
      // Older saved editions may still point to the removed opening cover.
      if (s.screen === 'cover') {
        s.screen = 'reader';
        s.position = 0;
      }
      if (s.screen === 'network') s.screen = 'reader';
      // Resume old saves on the next story while the partner moment is paused.
      if (!partnerMomentEnabled && s.position === editionNavigation(publications.find(p => p.id === s.publication)!.storyOrder.length).partner) {
        s.position += 1;
      }
      // Keep the bonus page after reload; incomplete older states resume reading.
      if (s.screen === 'complete' && !publications.find(p => p.id === s.publication)!.storyOrder
        .every(i => s.visited[s.publication]?.includes(stories[i].id))) s.screen = 'reader';
      s.readingDays = [...new Set(s.readingDays)].sort().slice(-366);
      // Preserve the previous demo's established streak when upgrading a save
      // that is already sitting on today's completed edition.
      if (!hadReadingDays && s.screen === 'complete') s.readingDays.push(localDateKey());
      s.favouritePublicationIds = Array.isArray(s.favouritePublicationIds)
        ? [...new Set(s.favouritePublicationIds.filter((id: unknown) => publications.some(p => p.id === id)))]
        : [];
      return s;
    }
  } catch { /* Storage may be unavailable in a private browser session. */ }
  return fresh();
}

const directPublication = !readerContext.edition && publications.find(publication => publication.id === window.location.pathname.split('/')[1]);
if (directPublication) readerContext.publicationId = directPublication.id;
const restored = restore();
if (directPublication && restored.publication !== directPublication.id) {
  restored.publication = directPublication.id;
  restored.position = 0;
  restored.screen = 'reader';
}
if (readerContext.edition?.mode === 'publication') {
  restored.favouritePublicationIds = readPublicFavourites() ?? [];
  const articleId = new URLSearchParams(window.location.search).get('article');
  const index = readerContext.edition.articles.findIndex(article => article.id === articleId);
  if (index >= 0) {
    restored.position = editionNavigation(readerContext.edition.articles.length).storyPosition(index);
    restored.screen = 'reader';
  }
}

export const demo = $state({
  data: restored,
  storyView: { text: false, scroll: 0 },
  sheet: null as SheetKind | null,
  installPrompt: null as BeforeInstallPromptEvent | null,
  installed: false,
  completionSequence: 0,
  completionMoment: {
    id: 0,
    isNewCompletion: false,
    streakFrom: 0,
    streakTo: 0,
    editionXpFrom: 0,
    editionXpTo: 0,
    networkXpFrom: 0,
    networkXpTo: 0,
  },
  toast: { message: '', amount: '', kind: '' as '' | 'spent' | 'received', visible: false, anchor: undefined as DOMRect | undefined },
  walletChange: { id: 0, amount: '', label: '', kind: '' as '' | 'spent' | 'received' },
});

export function currentPub() { readerRuntime.revision; return publications.find(p => p.id === demo.data.publication)!; }
export function getStories() { return currentPub().storyOrder.map(i => stories[i]); }
export function storyIndex() { return editionNavigation(getStories().length).storyIndex(demo.data.position); }
export function isPartnerMoment() { return partnerMomentEnabled && demo.data.screen === 'reader' && demo.data.position === editionNavigation(getStories().length).partner; }
export function pubVisited() { return demo.data.visited[demo.data.publication] || []; }
export function pubExpanded() {
  if (readerContext.preview?.live && demo.data.publication === readerContext.publicationId) return getStories().map(story => story.id);
  return demo.data.expanded[demo.data.publication] || [];
}
export function unlockedEditionCount() {
  return publications.filter(publication => publication.storyOrder.length > 0 && publication.storyOrder
    .every(index => demo.data.expanded[publication.id]?.includes(stories[index].id))).length;
}
export function pubCollected() { return demo.data.collected[demo.data.publication] || []; }
export const xpRules = { unlock: 2, fullRead: 8, editionComplete: 20 } as const;
export interface EditionXpSummary {
  unlockCount: number;
  fullReadCount: number;
  unlockXp: number;
  fullReadXp: number;
  completionXp: number;
  total: number;
}
export function editionXp(publicationId = demo.data.publication): EditionXpSummary {
  const publication = publications.find(item => item.id === publicationId);
  if (!publication) return { unlockCount: 0, fullReadCount: 0, unlockXp: 0, fullReadXp: 0, completionXp: 0, total: 0 };
  const ids = publication.storyOrder.map(index => stories[index].id);
  const expanded = new Set(demo.data.expanded[publicationId] || []);
  const collected = new Set(demo.data.collected[publicationId] || []);
  const unlockCount = ids.filter(id => expanded.has(id)).length;
  const fullReadCount = ids.filter(id => collected.has(id)).length;
  const unlockXp = unlockCount * xpRules.unlock;
  const fullReadXp = fullReadCount * xpRules.fullRead;
  const completionXp = demo.data.completed.includes(publicationId) ? xpRules.editionComplete : 0;
  return { unlockCount, fullReadCount, unlockXp, fullReadXp, completionXp, total: unlockXp + fullReadXp + completionXp };
}
export function networkXp() { return publications.reduce((total, publication) => total + editionXp(publication.id).total, 0); }
export interface RecentReadingDay { key: string; label: string; date: string; read: boolean; today: boolean; }
function addTodayToReadingHistory() {
  const today = localDateKey();
  if (demo.data.readingDays.includes(today)) return false;
  demo.data.readingDays.push(today);
  demo.data.readingDays = [...new Set(demo.data.readingDays)].sort().slice(-366);
  return true;
}
export function readingStreak() {
  const read = new Set(demo.data.readingDays);
  const cursor = localDay(0);
  if (!read.has(localDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!read.has(localDateKey(cursor))) return 0;
  }
  let streak = 0;
  while (read.has(localDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
export function recentReadingHistory(length = 7): RecentReadingDay[] {
  const read = new Set(demo.data.readingDays);
  const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'short' });
  return Array.from({ length }, (_, index) => {
    const offset = index - length + 1;
    const day = localDay(offset);
    const key = localDateKey(day);
    return { key, label: offset === 0 ? 'Today' : weekday.format(day), date: String(day.getDate()), read: read.has(key), today: offset === 0 };
  });
}
export interface ReadingInsight {
  kicker: string;
  title: string;
  detail: string;
  sample: string;
}
export function readingInsight(): ReadingInsight {
  const firstSections = publications.flatMap(publication => {
    const editionIds = new Set(publication.storyOrder.map(index => stories[index].id));
    const firstFinished = (demo.data.collected[publication.id] || []).find(id => editionIds.has(id));
    return firstFinished ? [storySections[firstFinished] || 'News'] : [];
  });
  const finishedCount = publications.reduce((total, publication) => {
    const editionIds = new Set(publication.storyOrder.map(index => stories[index].id));
    return total + new Set((demo.data.collected[publication.id] || []).filter(id => editionIds.has(id))).size;
  }, 0);
  if (!firstSections.length) return {
    kicker: 'Reading note',
    title: 'Your reading pattern is taking shape.',
    detail: 'Finish a full story and the first signal will appear here.',
    sample: 'No full reads yet',
  };
  if (firstSections.length === 1) {
    const section = firstSections[0];
    const article = /^[aeiou]/i.test(section) ? 'an' : 'a';
    return {
      kicker: 'First signal',
      title: `${section} led the way.`,
      detail: `Your first full read in this edition was ${article} ${section.toLowerCase()} story.`,
      sample: `${finishedCount} full ${finishedCount === 1 ? 'read' : 'reads'} observed`,
    };
  }
  const counts = firstSections.reduce<Record<string, number>>((result, section) => {
    result[section] = (result[section] || 0) + 1;
    return result;
  }, {});
  const high = Math.max(...Object.values(counts));
  const leaders = Object.keys(counts).filter(section => counts[section] === high);
  if (leaders.length !== 1) return {
    kicker: 'Reading note',
    title: 'Your reading starts broadly.',
    detail: 'No single section leads your first full reads yet.',
    sample: `${firstSections.length} editions observed`,
  };
  const leader = leaders[0];
  return {
    kicker: 'Reading pattern',
    title: `You tend to finish ${leader.toLowerCase()} stories first.`,
    detail: `${leader} was your first full read in ${high} of ${firstSections.length} editions.`,
    sample: `${firstSections.length} editions observed`,
  };
}
export function halfwayProgress() {
  const edition = getStories();
  const target = Math.ceil(edition.length / 2);
  const collected = pubCollected();
  const firstHalf = edition.slice(0, target);
  const count = firstHalf.filter(story => collected.includes(story.id)).length;
  return { firstHalf, secondHalf: edition.slice(target), collected, count, target, total: edition.length, reached: count === target };
}
export function collect(id: string) {
  if (demo.data.screen !== 'reader' || isPartnerMoment() || getStories()[storyIndex()]?.id !== id
    || !pubExpanded().includes(id) || pubCollected().includes(id)) return;
  demo.data.collected[demo.data.publication] ||= [];
  demo.data.collected[demo.data.publication].push(id);
  persist();
}
export function openStory(id: string, publicationId = demo.data.publication, closeSheet = true, readArticle = false) {
  settleEditionTurn();
  const publication = publications.find(item => item.id === publicationId);
  if (!publication) return;
  const index = publication.storyOrder.findIndex(storyIndex => stories[storyIndex].id === id);
  if (index < 0) return;
  const position = editionNavigation(publication.storyOrder.length).storyPosition(index);
  const direction = demo.data.screen === 'complete' || position < demo.data.position ? 'backward' : 'forward';
  const animate = !demo.sheet && (demo.data.screen !== 'reader' || position !== demo.data.position || publicationId !== demo.data.publication);
  return turnEdition(() => {
    demo.data.publication = publicationId;
    demo.data.position = position;
    demo.data.screen = 'reader';
    if (closeSheet) demo.sheet = null;
    mark(readArticle);
  }, direction, animate, readArticle ? photoArticleScrollTop : 0);
}
export async function readStory(id: string) {
  const publicationId = demo.data.publication;
  await openStory(id, publicationId, true, true);
  if (!demo.sheet && demo.data.publication === publicationId && demo.data.screen === 'reader'
    && !isPartnerMoment() && getStories()[storyIndex()]?.id === id) {
    document.getElementById('article-title')?.focus({ preventScroll: true });
  }
}
export function persist() {
  if (readerContext.preview?.live) return;
  const json = JSON.stringify(demo.data);
  try { localStorage.setItem(storageKey, json); } catch { /* Fall back to session storage. */ }
  try { sessionStorage.setItem(storageKey, json); } catch { /* Reading still works without storage. */ }
}
function readPublicFavourites() {
  for (const storage of ['localStorage', 'sessionStorage'] as const) {
    try {
      const json = window[storage].getItem(publicFavouritesKey);
      if (!json) continue;
      const ids: unknown = JSON.parse(json);
      if (Array.isArray(ids)) return [...new Set(ids.filter((id): id is string => typeof id === 'string'))];
    } catch { /* Try the next storage option. */ }
  }
}
function persistPublicFavourites(ids: string[]) {
  const json = JSON.stringify(ids);
  try { localStorage.setItem(publicFavouritesKey, json); } catch { /* Fall back to session storage. */ }
  try { sessionStorage.setItem(publicFavouritesKey, json); } catch { /* Favourites still work in this tab. */ }
}
function favouritePublicationId(id: string) {
  return readerContext.edition?.mode === 'publication' && id === readerContext.publicationId
    ? readerContext.edition.publication.slug || id
    : id;
}
export function isFavouritePublication(id: string) {
  return demo.data.favouritePublicationIds.includes(favouritePublicationId(id));
}
export function toggleFavouritePublication(id: string) {
  const key = favouritePublicationId(id);
  const saved = isFavouritePublication(id);
  const stored = publicReader ? readPublicFavourites() : undefined;
  const favourites = stored ?? demo.data.favouritePublicationIds;
  demo.data.favouritePublicationIds = saved
    ? favourites.filter(favourite => favourite !== key)
    : [...new Set([...favourites, key])];
  if (publicReader) persistPublicFavourites(demo.data.favouritePublicationIds);
  persist();
}
export function nextFavouritePublication() {
  const favourites = publications.filter(publication => publication.storyOrder.length > 0
    && isFavouritePublication(publication.id));
  if (!favourites.length) return;
  const index = favourites.findIndex(publication => publication.id === demo.data.publication);
  const next = favourites[(index + 1) % favourites.length];
  return next?.id === demo.data.publication ? undefined : next;
}
export function mark(readArticle = false) {
  demo.storyView = { text: readArticle, scroll: 0 };
  if (directPublication && window.location.pathname.split('/')[1] !== demo.data.publication) {
    const { search, hash } = window.location;
    window.history.replaceState(window.history.state, '', `/${demo.data.publication}${search}${hash}`);
  }
  if (demo.data.screen === 'reader' && !isPartnerMoment()) {
    const id = getStories()[storyIndex()]?.id;
    if (id && !pubVisited().includes(id)) {
      demo.data.visited[demo.data.publication] ||= [];
      demo.data.visited[demo.data.publication].push(id);
    }
  }
  persist();
}
mark();

let toastTimer = 0;
let walletTimer = 0;
let walletChangeId = 0;
export function walletAnchor() { return document.querySelector('.wallet-button')?.getBoundingClientRect(); }
export function notify(message: string, anchor?: DOMRect, transaction?: { amount: string; kind: 'spent' | 'received' }) {
  window.clearTimeout(toastTimer);
  demo.toast = { message, amount: transaction?.amount || '', kind: transaction?.kind || '', visible: true, anchor };
  toastTimer = window.setTimeout(() => { demo.toast.visible = false; }, 3000);
}
export function showWalletChange(amount: string, kind: 'spent' | 'received', label: string) {
  window.clearTimeout(walletTimer);
  const id = ++walletChangeId;
  demo.walletChange = { id, amount, kind, label };
  walletTimer = window.setTimeout(() => {
    if (demo.walletChange.id === id) demo.walletChange = { id, amount: '', label: '', kind: '' };
  }, 1600);
}
export function openSheet(kind: SheetKind) {
  settleEditionTurn();
  demo.sheet = kind;
}
export function home() {
  const first = getStories()[0];
  if (first) return openStory(first.id);
}
export function start() {
  return turnEdition(() => { demo.data.paid = true; demo.data.screen = 'reader'; mark(); }, 'forward', false);
}
export function selectPublication(id: string, animate = false) {
  if (!publications.some(p => p.id === id)) return;
  return turnEdition(() => {
    demo.data.publication = id;
    demo.data.position = 0;
    demo.data.screen = 'reader';
    demo.sheet = null;
    mark();
  }, 'forward', animate);
}
export function move(delta: number) {
  settleEditionTurn();
  if (demo.data.screen === 'complete') {
    if (delta < 0) {
      const last = getStories().at(-1);
      if (last) return openStory(last.id);
    }
    if (delta > 0) {
      const next = nextFavouritePublication();
      if (next) return selectPublication(next.id, !demo.sheet);
      if (!readerContext.edition || readerContext.preview) notify('Favourite another publisher to swipe to its edition.');
    }
    return;
  }
  if (demo.data.screen !== 'reader') return;
  if (delta < 0 && demo.data.position === 0) return;
  const edition = getStories();
  if (!edition.length) return;
  const navigation = editionNavigation(edition.length);
  let position = Math.max(0, Math.min(navigation.last, demo.data.position + delta));
  if (!partnerMomentEnabled && position === navigation.partner) position += delta < 0 ? -1 : 1;
  let screen: State['screen'] = 'reader';
  if (delta > 0 && demo.data.position === navigation.last) {
    if (edition.every(story => pubVisited().includes(story.id))) {
      screen = 'complete';
    } else {
      const missing = getStories().findIndex(st => !pubVisited().includes(st.id));
      position = navigation.storyPosition(missing);
    }
  }
  if (position === demo.data.position && screen === demo.data.screen) return;
  const direction = screen === 'complete' || position > demo.data.position ? 'forward' : 'backward';
  return turnEdition(() => {
    demo.data.position = position;
    demo.data.screen = screen;
    if (screen === 'complete') {
      const publicationId = demo.data.publication;
      const isNewCompletion = !demo.data.completed.includes(publicationId);
      const streakFrom = readingStreak();
      const editionXpFrom = editionXp().total;
      const networkXpFrom = networkXp();
      if (isNewCompletion) demo.data.completed.push(publicationId);
      addTodayToReadingHistory();
      const id = demo.completionSequence + 1;
      demo.completionSequence = id;
      demo.completionMoment = {
        id,
        isNewCompletion,
        streakFrom,
        streakTo: readingStreak(),
        editionXpFrom,
        editionXpTo: editionXp().total,
        networkXpFrom,
        networkXpTo: networkXp(),
      };
    }
    mark();
  }, direction, !demo.sheet);
}
export function topup() {
  demo.data.balance += 100;
  persist();
  showWalletChange('+£1', 'received', 'Top-up received');
  notify('Balance topped up', walletAnchor(), { amount: '+£1', kind: 'received' });
}
export function ensureBalance() {
  if (demo.data.balance >= editionPrice) return false;
  demo.data.balance += 100;
  persist();
  showWalletChange('+£1', 'received', 'Automatic demo top-up');
  notify('Automatic demo top-up', walletAnchor(), { amount: '+£1', kind: 'received' });
  return true;
}
export function unlockEdition(id: string) {
  if (demo.data.screen !== 'reader' || isPartnerMoment() || getStories()[storyIndex()]?.id !== id || pubExpanded().includes(id)) return;
  ensureBalance();
  demo.data.expanded[demo.data.publication] = getStories().map(story => story.id);
  demo.data.balance -= editionPrice;
  demo.data.unlockSpend += editionPrice;
  persist();
  showWalletChange(`−${editionPrice}p`, 'spent', 'Full edition unlocked');
  notify('Full edition unlocked', walletAnchor(), { amount: `−${editionPrice}p`, kind: 'spent' });
}
export function claim() {
  if (!isPartnerMoment() || demo.data.reward) return;
  demo.data.reward = true;
  demo.data.balance += 10;
  persist();
  showWalletChange('+10p', 'received', 'Partner reward received');
  notify('Partner reward received', walletAnchor(), { amount: '+10p', kind: 'received' });
}
export function reset() {
  turnEdition(() => {
    demo.sheet = null;
    demo.data = fresh();
    if (publicReader) persistPublicFavourites([]);
    resetNewsletters();
    mark();
  }, 'forward', false);
  notify('Fresh edition. Balance reset to £1.00.');
}
export const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const isSafari = () => isIos() && /safari/i.test(navigator.userAgent) && !/crios|fxios|edgios|opios/i.test(navigator.userAgent);
export const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
export function canInstall() { return !readerContext.edition && !demo.installed && !isStandalone() && (isIos() || /android/i.test(navigator.userAgent) || Boolean(demo.installPrompt)); }
export async function install() {
  if (demo.installPrompt) {
    const prompt = demo.installPrompt;
    demo.installPrompt = null;
    await prompt.prompt();
    await prompt.userChoice;
  } else openSheet('install');
}

export function registerModelTools() {
  interface ModelContext { registerTool(tool: { name: string; description: string; inputSchema: object; annotations: { readOnlyHint: boolean }; execute: (input: unknown) => unknown }): void | Promise<void>; unregisterTool?(name: string): void; }
  const context = (document as Document & { modelContext?: ModelContext }).modelContext;
  if (!context) return () => {};
  const tools = [
    { name: 'read_demo_edition', description: 'Read the current fictional edition progress, unlocked articles, rewards, and simulated wallet balance.', inputSchema: { type: 'object', properties: {}, additionalProperties: false }, annotations: { readOnlyHint: true }, execute: () => ({ ...$state.snapshot(demo.data), visited: [...pubVisited()] }) },
    { name: 'navigate_demo_story', description: 'Move to the next or previous story in the automatic demo reading flow. Scrolling beyond a preview unlocks the full edition for one simulated 20p charge.', inputSchema: { type: 'object', properties: { direction: { type: 'string', enum: ['next', 'previous'] } }, required: ['direction'], additionalProperties: false }, annotations: { readOnlyHint: false }, execute: async (input: unknown) => {
      const value = input as { direction?: unknown };
      if (!value || !['next', 'previous'].includes(String(value.direction))) throw new Error('Direction must be next or previous');
      if (demo.data.screen !== 'reader') throw new Error('Open the edition reader first');
      await move(value.direction === 'next' ? 1 : -1);
      return { screen: demo.data.screen, position: demo.data.position, visited: pubVisited().length };
    } },
  ];
  for (const tool of tools) { try { Promise.resolve(context.registerTool(tool)).catch(() => {}); } catch { /* Optional browser API. */ } }
  return () => tools.forEach(tool => context.unregisterTool?.(tool.name));
}
