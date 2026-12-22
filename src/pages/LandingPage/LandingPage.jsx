import { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

// Hooks
import { useAtmosphere } from '@/hooks/landing/useAtmosphere';
import { useAudioController } from '@/hooks/landing/useAudioController';
import { useParallax } from '@/hooks/landing/useParallax';
import { useAssetLoader } from '@/hooks/landing/useAssetLoader';

// Assets
import bgNight from '@/assets/landing_page/bg_night.png';
import bgDay from '@/assets/landing_page/bg_day.png';
import bgSunrise from '@/assets/landing_page/bg_sunrise.png';
import bgSunset from '@/assets/landing_page/bg_sunset.png';
import fireplace from '@/assets/landing_page/fireplace.gif';
import fireplaceExtinguish from '@/assets/landing_page/fireplace_extinguish.gif';
import FireplaceEffects from '@/components/effects/SmokeEffect';
import RainEffect from '@/components/effects/RainEffect';

// Utils
import { generateFireflies } from '@/utils/fireflies';
import { playSample, unlock } from '@/audio/audioEngine';
import { thunder, hiss, crackle } from '@/audio/sfx';
import buttonClick from '@/assets/audio/sfx/button_click.mp3';

export default function LandingPage() {
    const navigate = useNavigate();

    // Custom Hooks
    const {
        timeOfDay, setTimeOfDay,
        isAutoMode, setIsAutoMode,
        isRainOn, setIsRainOn,
        currentTime, weatherDesc,
        atmospherePhrases
    } = useAtmosphere();

    const { isMusicOn, setIsMusicOn } = useAudioController(isRainOn);

    const { bgTransform, fireplaceTransform } = useParallax();

    const imageSources = useMemo(() => [bgDay, bgNight, bgSunrise, bgSunset, fireplace, fireplaceExtinguish], []);
    const isLoaded = useAssetLoader(imageSources);

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isEntering, setIsEntering] = useState(false);
    const [sparks, setSparks] = useState([]);
    const sparkId = useRef(0);

    // Thunder rumbles when rain starts (not on the first render)
    const wasRaining = useRef(isRainOn);
    useEffect(() => {
        if (isRainOn && !wasRaining.current) thunder();
        wasRaining.current = isRainOn;
    }, [isRainOn]);

    // Clicking the fire: sparks pop and the wood crackles; the rain-soaked fire only hisses
    const handleFireClick = (e) => {
        if (isRainOn) {
            hiss();
            return;
        }
        crackle();
        const rect = e.currentTarget.getBoundingClientRect();
        const originX = rect.left + rect.width / 2;
        const originY = rect.top + rect.height * 0.3;
        const batch = Array.from({ length: 14 }, () => ({
            id: sparkId.current++,
            x: originX + (Math.random() - 0.5) * rect.width * 0.3,
            y: originY,
            dx: (Math.random() - 0.5) * 140,
            dy: -(60 + Math.random() * 140),
            size: 3 + Math.floor(Math.random() * 3),
            color: ['#ffd24a', '#ff9a2e', '#ff6a1f', '#fff1a8'][Math.floor(Math.random() * 4)],
        }));
        const ids = batch.map((s) => s.id);
        setSparks((prev) => [...prev, ...batch]);
        setTimeout(() => setSparks((prev) => prev.filter((s) => !ids.includes(s.id))), 1000);
    };

    // Press-down, click sound, then a short fade to black before entering
    const handleEnter = (e) => {
        e.stopPropagation();
        if (isEntering) return;
        unlock();
        playSample(buttonClick, 0.5);
        setIsEntering(true);
        setTimeout(() => navigate('/homepage'), 700);
    };
    const fireflies = useMemo(() => generateFireflies(), []);

    const backgrounds = {
        day: bgDay,
        night: bgNight,
        sunrise: bgSunrise,
        sunset: bgSunset
    };

    return (
        <div className="landing-container">

            {/* Top Status Bar */}
            <div className={`landing-top-status ${timeOfDay} ${isLoaded ? 'appear' : ''}`}>
                <div className="status-container">
                    <div className="status-line primary">
                        <span className="status-time">
                            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}
                        </span> in Mumbai,
                    </div>
                    <div className="status-line secondary">
                        {atmospherePhrases[timeOfDay]?.[weatherDesc] || "checking the skies..."}
                    </div>
                </div>
            </div>

            {/* Mobile Menu Toggle */}
            <div
                className={`mobile-menu-toggle ${isMenuOpen ? 'open' : ''} ${isLoaded ? 'appear' : ''}`}
                onClick={(e) => { e.stopPropagation(); setIsMenuOpen(!isMenuOpen); }}
            >
                <div className="bar"></div>
                <div className="bar"></div>
                <div className="bar"></div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`}>
                <div className="mobile-menu-content">
                    <div className="mobile-control-group">
                        <h3>SCENE</h3>
                        <div className="mobile-buttons-row">
                            <button className={`pixel-button ${isAutoMode ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setIsAutoMode(true); }}>AUTO</button>
                            <button className={`pixel-button ${!isAutoMode && timeOfDay === 'sunrise' ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setTimeOfDay('sunrise'); setIsAutoMode(false); }}>SUNRISE</button>
                            <button className={`pixel-button ${!isAutoMode && timeOfDay === 'day' ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setTimeOfDay('day'); setIsAutoMode(false); }}>DAY</button>
                            <button className={`pixel-button ${!isAutoMode && timeOfDay === 'sunset' ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setTimeOfDay('sunset'); setIsAutoMode(false); }}>SUNSET</button>
                            <button className={`pixel-button ${!isAutoMode && timeOfDay === 'night' ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setTimeOfDay('night'); setIsAutoMode(false); }}>NIGHT</button>
                        </div>
                    </div>
                    <div className="mobile-control-group">
                        <h3>EFFECTS</h3>
                        <div className="mobile-buttons-row">
                            <button className={`pixel-button ${isMusicOn ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setIsMusicOn(!isMusicOn); }}>MUSIC: {isMusicOn ? 'ON' : 'OFF'}</button>
                            <button className={`pixel-button ${isRainOn ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setIsRainOn(!isRainOn); setIsAutoMode(false); }}>RAIN: {isRainOn ? 'ON' : 'OFF'}</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Desktop Atmosphere Controls */}
            <div className={`landing-controls scene-controls desktop-only ${isLoaded ? 'appear' : ''}`}>
                <div className="control-group row">
                    <button
                        className={`pixel-button ${isAutoMode ? 'active' : ''}`}
                        onClick={(e) => { e.stopPropagation(); setIsAutoMode(true); }}
                        style={{ borderRight: '2px solid rgba(246, 238, 211, 0.4)', marginRight: '5px' }}
                    >
                        AUTO
                    </button>
                    <button className={`pixel-button ${!isAutoMode && timeOfDay === 'sunrise' ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setTimeOfDay('sunrise'); setIsAutoMode(false); }}>SUNRISE</button>
                    <button className={`pixel-button ${!isAutoMode && timeOfDay === 'day' ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setTimeOfDay('day'); setIsAutoMode(false); }}>DAY</button>
                    <button className={`pixel-button ${!isAutoMode && timeOfDay === 'sunset' ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setTimeOfDay('sunset'); setIsAutoMode(false); }}>SUNSET</button>
                    <button className={`pixel-button ${!isAutoMode && timeOfDay === 'night' ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setTimeOfDay('night'); setIsAutoMode(false); }}>NIGHT</button>
                </div>
            </div>

            <div className={`landing-controls effects-controls desktop-only ${isLoaded ? 'appear' : ''}`}>
                <div className="control-group row">
                    <button className={`pixel-button ${isMusicOn ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setIsMusicOn(!isMusicOn); }}>MUSIC: {isMusicOn ? 'ON' : 'OFF'}</button>
                    <button className={`pixel-button ${isRainOn ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setIsRainOn(!isRainOn); setIsAutoMode(false); }}>RAIN: {isRainOn ? 'ON' : 'OFF'}</button>
                </div>
            </div>

            {/* Fireflies */}
            <div className={`fireflies-container ${isLoaded && timeOfDay === 'night' ? 'appear' : ''}`}>
                {fireflies.map((firefly) => (
                    <div
                        key={firefly.id}
                        className="firefly"
                        style={{
                            top: firefly.top,
                            left: firefly.left,
                            '--delay': firefly.delay,
                            '--duration': firefly.duration,
                            '--color': firefly.color,
                            '--size': firefly.size
                        }}
                    />
                ))}
            </div>

            {/* Background Effects */}
            <FireplaceEffects className={`landing-smoke ${isLoaded && !isRainOn ? 'appear' : ''}`} />

            <div className={`rain-container ${isLoaded ? 'appear' : ''}`} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 15 }}>
                {isRainOn && <RainEffect />}
            </div>

            {/* Background Images */}
            {Object.entries(backgrounds).map(([key, src]) => (
                <img
                    key={key}
                    className={`landing-background ${timeOfDay === key ? 'active' : ''}`}
                    src={src}
                    alt={key}
                    style={bgTransform}
                />
            ))}

            <img
                className={`landing-fireplace ${!isRainOn && isLoaded ? 'appear' : ''}`}
                src={fireplace}
                alt="Fireplace"
                onClick={handleFireClick}
                style={fireplaceTransform}
            />
            <img
                className={`landing-fireplace extinguished ${isRainOn && isLoaded ? 'appear' : ''}`}
                src={fireplaceExtinguish}
                alt="Extinguished Fireplace"
                onClick={handleFireClick}
                style={fireplaceTransform}
            />

            <div className={`landing-content ${timeOfDay} ${isLoaded ? 'appear' : ''}`}>
                SHAUNAK KARVE
                <span className="landing-subtitle">Inspire to Create</span>
            </div>

            <div className={`landing-enter-container ${isLoaded ? 'appear' : ''}`}>
                <button
                    className={`default mc-button ${isEntering ? 'is-pressed' : ''}`}
                    onClick={handleEnter}
                >
                    ENTER  &nbsp;WORLD
                </button>
            </div>

            {sparks.map((s) => (
                <span
                    key={s.id}
                    className="landing-spark"
                    style={{ left: s.x, top: s.y, width: s.size, height: s.size, background: s.color, '--dx': `${s.dx}px`, '--dy': `${s.dy}px` }}
                />
            ))}

            <div className={`landing-fade ${isEntering ? 'active' : ''}`} />
        </div>
    );
}
