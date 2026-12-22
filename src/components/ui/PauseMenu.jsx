import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { McButton } from '@/components/ui/McPanel';
import { CONTACTS } from '@/data/contactData';
import { useAudioState } from '@/audio/useAudio';
import { setMusicOn, setMuted, setVolume } from '@/audio/audioEngine';
import { isPanelOpen } from '@/utils/panelState';
import resumePdf from '@/assets/documents/resume.pdf';
import './PauseMenu.css';

// Esc opens a vanilla-style game menu on every page (when no panel is open).
export default function PauseMenu() {
    const navigate = useNavigate();
    const { musicOn, muted, volume } = useAudioState();
    const [open, setOpen] = useState(false);
    const [screen, setScreen] = useState('main'); // main | contact | music

    const close = () => {
        setOpen(false);
        setScreen('main');
    };

    // load the pixel fonts up front so the menu never flashes in a fallback font
    useEffect(() => {
        document.fonts?.load("32px 'Minecraft'");
        document.fonts?.load("32px 'Minecraft-Buttons'");
    }, []);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key !== 'Escape') return;
            if (open) {
                e.stopPropagation();
                if (screen === 'main') close();
                else setScreen('main');
            } else if (!isPanelOpen()) {
                setOpen(true);
            }
        };
        // capture phase: runs before the panels' own Esc handlers
        window.addEventListener('keydown', onKeyDown, true);
        return () => window.removeEventListener('keydown', onKeyDown, true);
    }, [open, screen]);

    if (!open) return null;

    return (
        <div className="pause-menu" role="dialog" aria-modal="true" aria-label="Game menu" onClick={close}>
            <div className="pause-menu__column" onClick={(e) => e.stopPropagation()}>
                {screen === 'main' && (
                    <>
                        <h2 className="pause-menu__title">Game Menu</h2>
                        <McButton wide onClick={close}>Back to Game</McButton>
                        <McButton wide as="a" href={resumePdf} download="Shaun_Resume.pdf">Resume</McButton>
                        <McButton wide onClick={() => setScreen('contact')}>Contact</McButton>
                        <McButton wide onClick={() => setScreen('music')}>Music</McButton>
                        <McButton wide onClick={() => { close(); navigate('/'); }}>Quit to Title</McButton>
                    </>
                )}

                {screen === 'contact' && (
                    <>
                        <h2 className="pause-menu__title">Contact</h2>
                        {CONTACTS.map(({ Icon, label, href }) => (
                            <McButton key={label} wide as="a" href={href} target="_blank" rel="noopener noreferrer">
                                <Icon size={22} aria-hidden="true" />
                                {label}
                            </McButton>
                        ))}
                        <McButton wide onClick={() => setScreen('main')}>Done</McButton>
                    </>
                )}

                {screen === 'music' && (
                    <>
                        <h2 className="pause-menu__title">Music &amp; Sound</h2>
                        <McButton wide onClick={() => setMusicOn(!musicOn)}>Music: {musicOn ? 'ON' : 'OFF'}</McButton>
                        <label className="pause-slider">
                            <input
                                type="range"
                                min="0"
                                max="100"
                                step="1"
                                value={Math.round(volume * 100)}
                                onChange={(e) => setVolume(Number(e.target.value) / 100)}
                                aria-label="Volume"
                            />
                            <span className="pause-slider__fill" style={{ width: `${volume * 100}%` }} />
                            <span className="pause-slider__label">Volume: {Math.round(volume * 100)}%</span>
                        </label>
                        <McButton wide onClick={() => setMuted(!muted)}>Mute All Sound: {muted ? 'ON' : 'OFF'}</McButton>
                        <McButton wide onClick={() => setScreen('main')}>Done</McButton>
                    </>
                )}
            </div>
        </div>
    );
}
