// The one place that plays a sound when something is clicked.
//
// - Sounds fire on pointerdown (the moment the button goes down), not on click (which waits
//   for the release), so they never trail the press. Keyboard activation (Enter/Space on a
//   button) arrives as a click with no pointer, and is handled too.
// - Every clickable gets exactly one sound. An element (or an ancestor) can name its own with
//   data-sfx="<name>", which replaces the default click; data-sfx="none" means silence.
//   Components should NOT also play a sound in their onClick, or it would play twice.
import { unlock } from './audioEngine';
import { click, pageTurn, dogBark, chestOpen, chestClose } from './sounds';

// The names usable in data-sfx="..."
const SOUNDS = { click, pageTurn, dogBark, chestOpen, chestClose };

const INTERACTIVE = [
    'button', 'a[href]', 'summary', 'label',
    'input[type="button"]', 'input[type="submit"]', 'input[type="checkbox"]', 'input[type="radio"]',
    'select',
    '[role="button"]', '[role="link"]', '[role="menuitem"]', '[role="tab"]', '[role="option"]',
    '.homepage-interactive-wrapper', '.pixel-button', '.experience-node', '.exp-close-btn',
    '.exp-action-btn', '.mobile-nav-item', '.homepage-resume-wrapper', '.nav-arrow',
    '.close-button', '.clickable', '.cursor-pointer',
].join(',');

const soundFor = (target) => {
    if (!(target instanceof Element)) return null;
    const owner = target.closest('[data-sfx]');
    if (owner) return owner.dataset.sfx === 'none' ? null : SOUNDS[owner.dataset.sfx] ?? SOUNDS.click;
    if (target.closest(':disabled, [aria-disabled="true"]')) return null;
    if (target.closest(INTERACTIVE)) return SOUNDS.click;
    // Catch-all for React clickables styled with cursor: pointer
    return window.getComputedStyle(target).cursor === 'pointer' ? SOUNDS.click : null;
};

const play = (target) => {
    const sound = soundFor(target);
    if (!sound) return;
    unlock();
    try { sound(); } catch { /* audio is optional */ }
};

const onPointerDown = (e) => {
    if (e.button !== 0) return; // primary button / touch / pen only
    play(e.target);
};

// Keyboard-triggered clicks have detail === 0 and no preceding pointerdown
const onClick = (e) => {
    if (e.detail === 0) play(e.target);
};

export const installClickSfx = () => {
    // Capture phase: runs even when a component calls stopPropagation on the event
    window.addEventListener('pointerdown', onPointerDown, { capture: true, passive: true });
    window.addEventListener('click', onClick, { capture: true, passive: true });
    return () => {
        window.removeEventListener('pointerdown', onPointerDown, { capture: true });
        window.removeEventListener('click', onClick, { capture: true });
    };
};
