// One place for screen timing, so everything opens, closes and switches with the same feel.
const EASE_OUT = [0.22, 1, 0.36, 1];

// The dimmed, blurred layer behind a panel
export const backdropMotion = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.22, ease: 'easeOut' } },
    exit: { opacity: 0, transition: { duration: 0.16, ease: 'easeIn' } },
};

// The panel itself (book, crafting table, map). Only opacity and transform: cheap to animate.
export const panelMotion = {
    initial: { opacity: 0, y: 14, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.26, ease: EASE_OUT } },
    exit: { opacity: 0, y: 8, scale: 0.98, transition: { duration: 0.14, ease: 'easeIn' } },
};
