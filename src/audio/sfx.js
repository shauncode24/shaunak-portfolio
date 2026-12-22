// Synthesized sound effects (no audio files). Every call is a silent no-op until the first
// user gesture has unlocked the audio engine.
import { getAudio } from './audioEngine';

let noiseBuffer = null;
const noise = (ctx) => {
    if (!noiseBuffer) {
        noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    return src;
};

const env = (param, t, peak, attack, release) => {
    param.setValueAtTime(0.0001, t);
    param.linearRampToValueAtTime(peak, t + attack);
    param.exponentialRampToValueAtTime(0.0001, t + attack + release);
};

const run = (fn) => {
    const audio = getAudio();
    if (!audio || audio.ctx.state !== 'running') return;
    try { fn(audio.ctx, audio.master); } catch { /* audio is optional */ }
};

// Short airy swish of a page turning
export const pageTurn = () => run((ctx, out) => {
    const t = ctx.currentTime;
    [0, 0.09].forEach((offset, i) => {
        const src = noise(ctx);
        const filter = ctx.createBiquadFilter();
        const g = ctx.createGain();
        filter.type = 'bandpass';
        filter.Q.value = 0.8;
        filter.frequency.setValueAtTime(1200, t + offset);
        filter.frequency.exponentialRampToValueAtTime(4200, t + offset + 0.16);
        env(g.gain, t + offset, i ? 0.12 : 0.2, 0.04, 0.14);
        src.connect(filter).connect(g).connect(out);
        src.start(t + offset, Math.random() * 2);
        src.stop(t + offset + 0.25);
    });
});

// Metallic clang of an anvil
export const anvil = () => run((ctx, out) => {
    const t = ctx.currentTime;
    [[620, 0.16], [1390, 0.11], [2210, 0.08], [3470, 0.05]].forEach(([freq, peak]) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        env(g.gain, t, peak, 0.004, 0.55);
        osc.connect(g).connect(out);
        osc.start(t);
        osc.stop(t + 0.7);
    });
    const thud = ctx.createOscillator();
    const tg = ctx.createGain();
    thud.frequency.setValueAtTime(190, t);
    thud.frequency.exponentialRampToValueAtTime(70, t + 0.15);
    env(tg.gain, t, 0.3, 0.003, 0.18);
    thud.connect(tg).connect(out);
    thud.start(t);
    thud.stop(t + 0.25);
    const click = noise(ctx);
    const cg = ctx.createGain();
    env(cg.gain, t, 0.2, 0.002, 0.04);
    click.connect(cg).connect(out);
    click.start(t);
    click.stop(t + 0.06);
});

// Bright rising blip of an experience orb
export const xpOrb = () => run((ctx, out) => {
    const t = ctx.currentTime;
    const base = 520 + Math.random() * 120;
    [[base, 0], [base * 1.5, 0.07], [base * 2, 0.14]].forEach(([freq, offset]) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * 0.85, t + offset);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.15, t + offset + 0.12);
        env(g.gain, t + offset, 0.16, 0.01, 0.16);
        osc.connect(g).connect(out);
        osc.start(t + offset);
        osc.stop(t + offset + 0.25);
    });
});

// Crack followed by a long low rumble
export const thunder = () => run((ctx, out) => {
    const t = ctx.currentTime + 0.05;
    const src = noise(ctx);
    const low = ctx.createBiquadFilter();
    const g = ctx.createGain();
    low.type = 'lowpass';
    low.frequency.setValueAtTime(900, t);
    low.frequency.exponentialRampToValueAtTime(70, t + 3.5);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.9, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.35, t + 0.5);
    g.gain.linearRampToValueAtTime(0.5, t + 1.1);   // second roll
    g.gain.exponentialRampToValueAtTime(0.0001, t + 4);
    src.connect(low).connect(g).connect(out);
    src.start(t, Math.random() * 2);
    src.stop(t + 4.2);
});

// Water hitting hot embers
export const hiss = () => run((ctx, out) => {
    const t = ctx.currentTime;
    const src = noise(ctx);
    const high = ctx.createBiquadFilter();
    const g = ctx.createGain();
    high.type = 'highpass';
    high.frequency.value = 3500;
    env(g.gain, t, 0.22, 0.05, 0.9);
    src.connect(high).connect(g).connect(out);
    src.start(t, Math.random() * 2);
    src.stop(t + 1.1);
});

// Burst of tiny wood pops
export const crackle = () => run((ctx, out) => {
    const t = ctx.currentTime;
    for (let i = 0; i < 12; i++) {
        const at = t + Math.random() * 0.5;
        const src = noise(ctx);
        const band = ctx.createBiquadFilter();
        const g = ctx.createGain();
        band.type = 'bandpass';
        band.frequency.value = 1800 + Math.random() * 3500;
        band.Q.value = 1.2;
        env(g.gain, at, 0.12 + Math.random() * 0.25, 0.001, 0.012 + Math.random() * 0.02);
        src.connect(band).connect(g).connect(out);
        src.start(at, Math.random() * 2);
        src.stop(at + 0.06);
    }
});
