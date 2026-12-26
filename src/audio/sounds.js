// Every sound effect on the site, in one place. All are audio files (trimmed to start right on
// the sound), preloaded and decoded ahead of time so they play the instant they are triggered.
//
// Who plays what:
//   click, pageTurn, dogBark, chestOpen, chestClose  -> audio/clickSfx.js, on press (data-sfx)
//   pageTurn (arrow keys)                            -> pages/Projects/Projects.jsx
//   chestClose (Esc)                                 -> hooks/home/useAboutMeInteractions.js
//   xpOrb (correct craft)                            -> hooks/skills/useSkillsLogic.js
//   thunder (rain turned on)                         -> pages/LandingPage/LandingPage.jsx
//   levelUp (XP bar fills)                           -> pages/Experience/Experience.jsx
//   catMeow (now and then)                           -> hooks/home/useRandomMeow.js
// Music and the looping fire/rain beds live in audio/audioEngine.js.
import { playSample, preloadSamples, isRunning } from './audioEngine';
import buttonClick from '@/assets/audio/sfx/button_click.mp3';
import pageTurnSfx from '@/assets/audio/sfx/page_turn.mp3';
import dogBarkSfx from '@/assets/audio/sfx/dog_bark.mp3';
import chestOpenSfx from '@/assets/audio/sfx/chest_open.ogg';
import chestCloseSfx from '@/assets/audio/sfx/chest_close.ogg';
import xpOrbSfx from '@/assets/audio/sfx/xp_orb.mp3';
import thunderSfx from '@/assets/audio/sfx/thunder.mp3';
import levelUpSfx from '@/assets/audio/sfx/xp-level-up.mp3';
import catMeowSfx from '@/assets/audio/sfx/cat_meow.mp3';

preloadSamples(
    buttonClick, pageTurnSfx, dogBarkSfx, chestOpenSfx, chestCloseSfx,
    xpOrbSfx, thunderSfx, levelUpSfx, catMeowSfx,
);

export const click = () => playSample(buttonClick, 0.5);
export const pageTurn = () => playSample(pageTurnSfx, 0.6);
export const dogBark = () => playSample(dogBarkSfx, 0.2);
export const chestOpen = () => playSample(chestOpenSfx, 0.2);
export const chestClose = () => playSample(chestCloseSfx, 0.2);
export const xpOrb = () => playSample(xpOrbSfx, 0.4);
export const levelUp = () => playSample(levelUpSfx, 0.35);

// Not triggered by a click, so they stay silent until the visitor has interacted with the page
export const thunder = () => { if (isRunning()) playSample(thunderSfx, 0.45); };
export const catMeow = () => { if (isRunning()) playSample(catMeowSfx, 0.25); };
