// One shared audio engine for the whole site: master volume + global mute (remembered in
// localStorage), a single universal music player that cross-fades between tracks, looping
// ambience beds (fire, rain) that fade in and out, and one-shot samples.
import bgMusic1 from '@/assets/audio/music/bg_music_1.mp3';
import bgMusic2 from '@/assets/audio/music/bg_music_2.mp3';
import bgMusic3 from '@/assets/audio/music/bg_music_3.mp3';
import fireCrackling from '@/assets/audio/sfx/fire_cackling.mp3';
import rainSFX from '@/assets/audio/sfx/rain.mp3';
import buttonClick from '@/assets/audio/sfx/button_click.mp3';
import { createAmbientTrack } from './ambientTrack';

const STORAGE_KEY = 'portfolio-audio';
const MUSIC_FADE = 4; // seconds, used for cross-fades between tracks
const AMBIENCE_FADE = 1.5;
const SYNTH_TRACK_LENGTH_MS = 80000;

const TRACKS = [
    { id: 'music1', type: 'file', src: bgMusic1, gain: 0.4 },
    { id: 'music2', type: 'file', src: bgMusic2, gain: 0.4 },
    { id: 'music3', type: 'file', src: bgMusic3, gain: 0.4 },
    { id: 'calm', type: 'synth', gain: 0.5 },
];

const AMBIENCE = {
    fire: { src: fireCrackling, gain: 0.6 },
    rain: { src: rainSFX, gain: 0.5 },
};

const loadSaved = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return {
            muted: Boolean(saved?.muted),
            volume: typeof saved?.volume === 'number' ? Math.min(1, Math.max(0, saved.volume)) : 1,
        };
    } catch {
        return { muted: false, volume: 1 };
    }
};

let state = { musicOn: false, ...loadSaved() };
const listeners = new Set();

const emit = () => {
    state = { ...state };
    listeners.forEach((l) => l());
};

export const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};
export const getState = () => state;

const persist = () => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ muted: state.muted, volume: state.volume }));
    } catch {
        /* storage is optional */
    }
};

// ---------- Web Audio plumbing ----------
let ctx = null;
let master = null;

const masterLevel = () => (state.muted ? 0 : state.volume);

const applyMaster = () => {
    if (!ctx) return;
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(masterLevel(), t + 0.05);
};

// Browsers only allow audio after a gesture, so the context is created on the first one.
export const unlock = () => {
    if (!ctx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        ctx = new Ctx();
        master = ctx.createGain();
        master.gain.value = masterLevel();
        master.connect(ctx.destination);
        applyAmbience();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => { });
    return ctx;
};

if (typeof window !== 'undefined') {
    ['pointerdown', 'keydown'].forEach((evt) => window.addEventListener(evt, unlock, { capture: true, passive: true }));
}

// The context and master bus, or null until the first user gesture (so sfx stay silent, never throw)
export const getAudio = () => (ctx ? { ctx, master } : null);

const fade = (gainNode, target, seconds) => {
    const t = ctx.currentTime;
    gainNode.gain.cancelScheduledValues(t);
    gainNode.gain.setValueAtTime(gainNode.gain.value, t);
    gainNode.gain.linearRampToValueAtTime(target, t + seconds);
};

// ---------- Volume + mute ----------
export const setVolume = (value) => {
    state.volume = Math.min(1, Math.max(0, value));
    persist();
    emit();
    applyMaster();
};

export const setMuted = (muted) => {
    state.muted = muted;
    persist();
    emit();
    applyMaster();
};

// ---------- Universal music (cross-fades between tracks) ----------
let current = null;
let lastTrackId = null;

const pickTrack = () => {
    const pool = TRACKS.filter((t) => t.id !== lastTrackId);
    return pool[Math.floor(Math.random() * pool.length)];
};

const createChannel = (track) => {
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(master);
    if (track.type === 'file') {
        const el = new Audio(track.src);
        el.preload = 'auto';
        ctx.createMediaElementSource(el).connect(gain);
        return {
            track, gain, el, timers: [],
            start(onNearEnd) {
                el.addEventListener('timeupdate', () => {
                    if (el.duration && el.duration - el.currentTime < MUSIC_FADE + 0.5) onNearEnd();
                });
                el.play().catch(() => { });
            },
            dispose() { el.pause(); el.removeAttribute('src'); el.load(); gain.disconnect(); },
        };
    }
    const synth = createAmbientTrack(ctx, gain);
    return {
        track, gain, timers: [],
        start(onNearEnd) {
            synth.start();
            this.timers.push(setTimeout(onNearEnd, SYNTH_TRACK_LENGTH_MS));
        },
        dispose() { synth.stop(); gain.disconnect(); },
    };
};

const retire = (channel) => {
    channel.timers.forEach(clearTimeout);
    fade(channel.gain, 0, MUSIC_FADE);
    setTimeout(() => channel.dispose(), MUSIC_FADE * 1000 + 300);
};

const playTrack = (track) => {
    const channel = createChannel(track);
    current = channel;
    lastTrackId = track.id;
    let advanced = false;
    channel.start(() => {
        if (advanced || current !== channel) return;
        advanced = true;
        retire(channel);
        playTrack(pickTrack());
    });
    fade(channel.gain, track.gain, MUSIC_FADE);
};

const startMusic = () => {
    if (!ctx || current) return;
    playTrack(pickTrack());
};

const stopMusic = () => {
    if (!current) return;
    const channel = current;
    current = null;
    retire(channel);
};

// ---------- Ambience beds (fire, rain): on while music is on and a page wants them ----------
const ambience = Object.fromEntries(
    Object.entries(AMBIENCE).map(([name, cfg]) => [name, { ...cfg, wanted: false, channel: null }]),
);

function applyAmbience() {
    if (!ctx) return;
    Object.values(ambience).forEach((bed) => {
        const shouldPlay = bed.wanted && state.musicOn;
        if (shouldPlay) {
            if (!bed.channel) {
                const el = new Audio(bed.src);
                el.loop = true;
                const gain = ctx.createGain();
                gain.gain.value = 0;
                ctx.createMediaElementSource(el).connect(gain).connect(master);
                bed.channel = { el, gain, pauseTimer: null };
            }
            clearTimeout(bed.channel.pauseTimer);
            bed.channel.el.play().catch(() => { });
            fade(bed.channel.gain, bed.gain, AMBIENCE_FADE);
        } else if (bed.channel) {
            const { el, gain } = bed.channel;
            fade(gain, 0, AMBIENCE_FADE);
            clearTimeout(bed.channel.pauseTimer);
            bed.channel.pauseTimer = setTimeout(() => el.pause(), AMBIENCE_FADE * 1000 + 100);
        }
    });
}

export const setAmbience = (name, wanted) => {
    ambience[name].wanted = wanted;
    applyAmbience();
};

export const setMusicOn = (musicOn) => {
    unlock();
    state.musicOn = musicOn;
    emit();
    if (musicOn) startMusic();
    else stopMusic();
    applyAmbience();
};

// ---------- One-shot samples ----------
const rawCache = new Map();
const bufferCache = new Map();

const fetchRaw = (url) => {
    if (!rawCache.has(url)) rawCache.set(url, fetch(url).then((r) => r.arrayBuffer()));
    return rawCache.get(url);
};

const getBuffer = (url) => {
    if (!bufferCache.has(url)) {
        bufferCache.set(url, fetchRaw(url).then((raw) => ctx.decodeAudioData(raw.slice(0))));
    }
    return bufferCache.get(url);
};

export const playSample = (url, gain = 1) => {
    if (!ctx) return;
    getBuffer(url).then((buffer) => {
        const source = ctx.createBufferSource();
        const g = ctx.createGain();
        g.gain.value = gain;
        source.buffer = buffer;
        source.connect(g).connect(master);
        source.start();
    }).catch(() => { });
};

// Start downloading the click sound now so the very first click is not silent
if (typeof window !== 'undefined') fetchRaw(buttonClick);
