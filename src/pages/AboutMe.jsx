import { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { FaLinkedin, FaGithub, FaEnvelope, FaInstagram, FaPhone } from 'react-icons/fa';
import McPanel, { McButton } from '@/components/McPanel';
import RotatingText from '@/components/RotatingText';
import characterGif from '@/assets/about_me/character_2.gif';
import characterStill from '@/assets/about_me/character_2.png';
import helmetIcon from '@/assets/about_me/armour_icons/helmet.png';
import chestplateIcon from '@/assets/about_me/armour_icons/armour.png';
import leggingsIcon from '@/assets/about_me/armour_icons/leggins.png';
import bootsIcon from '@/assets/about_me/armour_icons/boots.png';
import resumePdf from '@/assets/resume.pdf';
import { projectsData } from '@/data/projectsData';
import { experienceData } from '@/data/experienceData';
import { skillsData } from '@/data/skillsData';
import './AboutMe.css';

const TABS = [
    { id: 'player', label: 'Player' },
    { id: 'stats', label: 'Stats' },
    { id: 'contact', label: 'Contact' },
];

const CONTACTS = [
    { Icon: FaLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/shaunakkarve/' },
    { Icon: FaGithub, label: 'GitHub', href: 'https://github.com/shauncode24' },
    { Icon: FaInstagram, label: 'Instagram', href: 'https://www.instagram.com/shaunak_2005/' },
    { Icon: FaEnvelope, label: 'Email', href: 'mailto:shaunakk05@gmail.com' },
    { Icon: FaPhone, label: 'Phone', href: 'tel:+919152080687' },
];

const PAGES = [
    {
        heading: 'Hey There!',
        text: "I'm a full-stack developer who enjoys turning rough ideas into things people actually enjoy using.",
    },
    {
        heading: 'The Little Things',
        text: "Animations that land just right, code that doesn't make future-me cry, and interfaces that just make sense. I'm all about making things that work well and feel even better.",
    },
    {
        heading: 'Where I Spawn',
        text: 'Mumbai-based, full-stack focused, perpetually experimenting. I jump between frontend polish and backend logic depending on what needs fixing.',
    },
];

const HOBBIES = [
    'sketching',
    'writing stories',
    'playing Minecraft',
    'listening to music',
    'reading history',
    'watching movies',
    'enjoying some cricket',
];

/* Armor slot icons (PNGs in assets/about_me/armour_icons) */
const ARMOR_SLOTS = [
    { id: 'helmet', icon: helmetIcon },
    { id: 'chestplate', icon: chestplateIcon },
    { id: 'leggings', icon: leggingsIcon },
    { id: 'boots', icon: bootsIcon },
];

const totalSkills = Object.values(skillsData).reduce((sum, list) => sum + list.length, 0);

const STATS = [
    { label: 'Projects built', value: projectsData.length },
    { label: 'Internships completed', value: experienceData.length },
    { label: 'Skills unlocked', value: totalSkills },
    { label: 'Home biome', value: 'Mumbai' },
];

function PlayerTab() {
    const reduceMotion = useReducedMotion();
    const [isGifPlaying, setIsGifPlaying] = useState(false);
    const [gifKey, setGifKey] = useState(0);
    const [page, setPage] = useState(0);
    const tiltRef = useRef(null);

    // Wave once shortly after the tab opens
    useEffect(() => {
        const timer = setTimeout(() => setIsGifPlaying(true), 800);
        return () => clearTimeout(timer);
    }, []);

    // Stop the wave after one loop
    useEffect(() => {
        if (!isGifPlaying) return undefined;
        const timer = setTimeout(() => setIsGifPlaying(false), 1880);
        return () => clearTimeout(timer);
    }, [isGifPlaying, gifKey]);

    const handleWave = () => {
        setGifKey((k) => k + 1);
        setIsGifPlaying(true);
    };

    // Like the inventory screen: the player turns towards the cursor
    const handleViewerMove = (e) => {
        if (reduceMotion || !tiltRef.current) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const dx = (e.clientX - rect.left) / rect.width - 0.5;
        const dy = (e.clientY - rect.top) / rect.height - 0.5;
        tiltRef.current.style.transform =
            `perspective(700px) rotateY(${dx * 28}deg) rotateX(${-dy * 10}deg)`;
    };

    const handleViewerLeave = () => {
        if (tiltRef.current) tiltRef.current.style.transform = '';
    };

    const current = PAGES[page];

    return (
        <div className="about-player-tab">
            <div className="about-inventory">
            <div className="about-armor" aria-hidden="true">
                {ARMOR_SLOTS.map((slot) => (
                    <div key={slot.id} className="about-armor__slot">
                        <img className="about-armor__icon" src={slot.icon} alt="" draggable="false" />
                    </div>
                ))}
            </div>
            <div
                className="about-viewer"
                onMouseMove={handleViewerMove}
                onMouseLeave={handleViewerLeave}
            >
                <div className="about-nametag">Shaunak Karve</div>
                <button
                    type="button"
                    className="about-character-btn"
                    onClick={handleWave}
                    aria-label="Click to wave"
                >
                    <div className="about-tilt" ref={tiltRef}>
                        <img
                            className="about-character"
                            src={characterStill}
                            alt="Shaunak's Minecraft character"
                            style={{ opacity: isGifPlaying ? 0 : 1 }}
                        />
                        {isGifPlaying && (
                            <img
                                key={gifKey}
                                className="about-character about-character--wave"
                                src={characterGif}
                                alt=""
                            />
                        )}
                    </div>
                </button>
                <div className="about-viewer__hint">Click to wave</div>
            </div>
            </div>

            <div className="about-book" aria-live="polite">
                <h3 className="about-book__heading">{current.heading}</h3>
                <p key={page} className="about-book__text">{current.text}</p>
                <div className="about-book__nav">
                    <McButton
                        className="about-page-btn"
                        onClick={() => setPage((p) => Math.max(0, p - 1))}
                        disabled={page === 0}
                        aria-label="Previous page"
                    >
                        &lt;
                    </McButton>
                    <span className="about-book__counter">
                        Page {page + 1} of {PAGES.length}
                    </span>
                    <McButton
                        className="about-page-btn"
                        onClick={() => setPage((p) => Math.min(PAGES.length - 1, p + 1))}
                        disabled={page === PAGES.length - 1}
                        aria-label="Next page"
                    >
                        &gt;
                    </McButton>
                </div>
            </div>
        </div>
    );
}

function StatsTab() {
    return (
        <div className="about-stats-tab">
            <dl className="about-stats">
                {STATS.map(({ label, value }) => (
                    <div key={label} className="about-stat">
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </dl>

            <div className="about-hobbies">
                <span>Away from the keyboard, I'm usually&nbsp;</span>
                <RotatingText
                    texts={HOBBIES}
                    mainClassName="about-hobbies__rotating"
                    splitLevelClassName="about-hobbies__split"
                    staggerFrom="last"
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '-120%' }}
                    staggerDuration={0.025}
                    transition={{ type: 'spring', damping: 30, stiffness: 400 }}
                    rotationInterval={3000}
                />
            </div>
        </div>
    );
}

function ContactTab() {
    return (
        <div className="about-contact-tab">
            {CONTACTS.map(({ Icon, label, href }) => (
                <McButton
                    key={label}
                    as="a"
                    wide
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <Icon size={22} aria-hidden="true" />
                    {label}
                </McButton>
            ))}
        </div>
    );
}

export default function AboutMe({ onClose }) {
    const [tab, setTab] = useState('player');

    return (
        <McPanel
            title="About Me"
            tabs={TABS}
            activeTab={tab}
            onTabChange={setTab}
            onClose={onClose}
            closeOnEsc={false /* Homepage's useAboutMeInteractions already handles Esc */}
            footer={
                <>
                    <McButton as="a" href={resumePdf} download="Shaun_Resume.pdf">
                        Download Resume
                    </McButton>
                    <McButton onClick={onClose}>Done</McButton>
                </>
            }
        >
            <div className="about-tabpanel" role="tabpanel" aria-label={TABS.find((t) => t.id === tab)?.label}>
                {tab === 'player' && <PlayerTab />}
                {tab === 'stats' && <StatsTab />}
                {tab === 'contact' && <ContactTab />}
            </div>
        </McPanel>
    );
}
