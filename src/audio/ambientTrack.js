// A calm, endlessly varying piano-style track made with Web Audio, so it needs no audio file.
// Slow pad chords plus sparse pentatonic notes through a soft echo.
const CHORDS = [
    [261.63, 329.63, 392.0],  // C
    [220.0, 261.63, 329.63],  // Am
    [174.61, 220.0, 261.63],  // F
    [196.0, 246.94, 293.66],  // G
];
const MELODY = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]; // C major pentatonic
const CHORD_SECONDS = 6;

export function createAmbientTrack(ctx, out) {
    const bus = ctx.createGain();
    bus.gain.value = 0.35;

    const echo = ctx.createDelay(1.5);
    echo.delayTime.value = 0.55;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.4;
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 1800;
    echo.connect(feedback).connect(tone).connect(echo);
    tone.connect(bus);
    bus.connect(out);

    let timer = null;
    let nextChord = 0;
    let chordIndex = 0;

    const tone1 = (freq, start, length, type, peak, sendEcho) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(peak, start + Math.min(1.2, length * 0.3));
        g.gain.exponentialRampToValueAtTime(0.0001, start + length);
        osc.connect(g);
        g.connect(bus);
        if (sendEcho) g.connect(echo);
        osc.start(start);
        osc.stop(start + length + 0.1);
    };

    const schedule = () => {
        const horizon = ctx.currentTime + 2;
        while (nextChord < horizon) {
            const chord = CHORDS[chordIndex % CHORDS.length];
            chord.forEach((f) => tone1(f, nextChord, CHORD_SECONDS + 1.5, 'triangle', 0.09, false));
            tone1(chord[0] / 2, nextChord, CHORD_SECONDS + 1, 'sine', 0.12, false);
            // a few sparse melody notes over each chord
            for (let beat = 0; beat < 4; beat++) {
                if (Math.random() < 0.65) {
                    const f = MELODY[Math.floor(Math.random() * MELODY.length)];
                    tone1(f, nextChord + beat * 1.5 + Math.random() * 0.4, 2.4, 'sine', 0.1, true);
                }
            }
            nextChord += CHORD_SECONDS;
            chordIndex++;
        }
    };

    return {
        start() {
            nextChord = ctx.currentTime + 0.1;
            schedule();
            timer = setInterval(schedule, 500);
        },
        stop() {
            clearInterval(timer);
            bus.disconnect();
        },
    };
}
