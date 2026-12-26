import { preloadSamples } from '@/audio/audioEngine';

// Everything under these folders, so anything added later is picked up automatically
const images = import.meta.glob('@/assets/**/*.{png,jpg,jpeg,gif,webp,svg}', {
    eager: true,
    query: '?url',
    import: 'default',
});
const sounds = import.meta.glob('@/assets/audio/sfx/{button_click,page_turn,dog_bark,chest_open,chest_close,xp_orb,xp-level-up,thunder,cat_meow}.{mp3,ogg}', {
    eager: true,
    query: '?url',
    import: 'default',
});

const MAX_WAIT_MS = 15000; // never trap a visitor on a slow connection; the rest keeps loading
const kept = []; // hold references so the decoded images stay cached
const listeners = new Set();
let progress = 0; // 0-100: the share of assets that have actually finished
let started = false;

const report = (value) => {
    if (value <= progress) return;
    progress = value;
    listeners.forEach((listener) => listener(progress));
};

const loadImage = (src) => new Promise((resolve) => {
    const img = new Image();
    kept.push(img);
    img.onload = () => {
        // Unpack it in the background too. Not awaited: decode() can stall for seconds on a
        // busy page, and the loading screen should only wait for the download.
        img.decode?.().catch(() => { });
        resolve();
    };
    img.onerror = resolve;
    img.src = src;
});

const start = () => {
    started = true;
    // Only the site's own fonts; the Google Fonts list has hundreds of subsets
    const fonts = [...(document.fonts ?? [])].filter((f) => f.family.includes('Minecraft'));
    const tasks = [
        ...Object.values(images).map(loadImage),
        ...Object.values(sounds).map((url) => preloadSamples(url)),
        ...fonts.map((f) => f.load()),
    ];
    let finished = 0;
    tasks.forEach((task) => {
        // a file that fails still counts, so one bad asset cannot stall the bar
        task.catch(() => { }).then(() => {
            finished += 1;
            report(Math.floor((finished / tasks.length) * 100));
        });
    });
    setTimeout(() => report(100), MAX_WAIT_MS);
};

// Starts loading on the first call. onProgress gets the current value, then every change.
export const preloadAssets = (onProgress) => {
    if (!started) start();
    if (!onProgress) return undefined;
    listeners.add(onProgress);
    onProgress(progress);
    return () => listeners.delete(onProgress);
};
