import { flushSync } from 'svelte';
import { reducedMotionPreference } from './motion';

export type TurnDirection = 'forward' | 'backward';
interface EditionTurn {
  apply: () => void;
  finish: () => void;
  transition?: ViewTransition;
  animation?: Animation;
}
let activeTurn: EditionTurn | undefined;

function motionToken(name: string, fallback: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

function motionMilliseconds(name: string, fallback: number) {
  const value = motionToken(name, `${fallback}ms`);
  const amount = Number.parseFloat(value);
  return Number.isFinite(amount) ? amount * (value.endsWith('s') && !value.endsWith('ms') ? 1000 : 1) : fallback;
}

function setTurnCanvas() {
  const shell = document.querySelector('.publication-shell');
  if (shell) document.documentElement.style.setProperty('--edition-turn-canvas', getComputedStyle(shell).backgroundColor);
}

export function resetReaderScroll(top = 0) {
  document.querySelector<HTMLElement>('.reader')?.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  window.scrollTo({ top, left: 0, behavior: 'instant' });
}

export function photoArticleScrollTop() {
  return document.querySelector<HTMLElement>('.reader > .scroll-cover')?.offsetHeight ?? 0;
}

// Commit a pending capture before calculating the next destination. Rapid swipes
// still count individually; an obsolete transition never replays its update.
export function settleEditionTurn() {
  const turn = activeTurn;
  if (!turn) return;
  turn.apply();
  turn.transition?.skipTransition();
  turn.animation?.cancel();
  turn.finish();
}

export function turnEdition(update: () => void, direction: TurnDirection, animate = true, scrollTop: number | (() => number) = 0): Promise<void> {
  settleEditionTurn();
  let applied = false;
  const apply = () => {
    if (applied) return;
    applied = true;
    // The new reader must mount at the top, not inherit the previous story's
    // end position and trigger its scroll-to-unlock or collection timers.
    resetReaderScroll();
    flushSync(update);
    resetReaderScroll(typeof scrollTop === 'function' ? scrollTop() : scrollTop);
    if (document.documentElement.dataset.editionTurn) setTurnCanvas();
  };
  const motion = reducedMotionPreference();
  if (!animate || motion.matches) {
    apply();
    return Promise.resolve();
  }

  const turn: EditionTurn = {
    apply,
    finish: () => {
      motion.removeEventListener('change', stopMotion);
      if (activeTurn !== turn) return;
      activeTurn = undefined;
      delete document.documentElement.dataset.editionTurn;
      document.documentElement.style.removeProperty('--edition-turn-canvas');
    },
  };
  const stopMotion = () => { if (motion.matches && activeTurn === turn) settleEditionTurn(); };
  activeTurn = turn;
  motion.addEventListener('change', stopMotion);

  const revealCard = () => {
    apply();
    // Older browsers get a small card reveal. Never transform the article
    // itself: that would make the fixed unlock footer move with its content.
    const card = document.querySelector<HTMLElement>('.reader .edition-card:not(.card-compact), .reader .story-media, .reader .sponsored-visual, .reader .completion');
    if (!card?.animate) { turn.finish(); return; }
    const distance = motionToken('--motion-distance-page', '24px');
    turn.animation = card.animate([
      { opacity: 0, transform: `translateX(${direction === 'forward' ? '' : '-'}${distance})` },
      { opacity: 1, transform: 'translateX(0)' },
    ], {
      duration: motionMilliseconds('--motion-duration-standard', 360),
      easing: motionToken('--motion-ease-enter', 'cubic-bezier(.16, 1, .3, 1)'),
    });
    turn.animation.finished.then(turn.finish, turn.finish);
  };

  if (typeof document.startViewTransition !== 'function') {
    revealCard();
    return Promise.resolve();
  }
  document.documentElement.dataset.editionTurn = direction;
  setTurnCanvas();
  try {
    // Only the viewport snapshots animate. One live reader means one set of
    // payment/reward timers, even while the old article is fading away.
    turn.transition = document.startViewTransition(apply);
    turn.transition.ready.catch(() => { /* Skipping an interrupted turn is normal. */ });
    turn.transition.finished.then(turn.finish, turn.finish);
    return turn.transition.updateCallbackDone.then(() => {}, () => { apply(); });
  } catch {
    delete document.documentElement.dataset.editionTurn;
    document.documentElement.style.removeProperty('--edition-turn-canvas');
    revealCard();
    return Promise.resolve();
  }
}
