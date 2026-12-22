import { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { FaLinkedin, FaGithub, FaEnvelope, FaInstagram, FaPhone } from 'react-icons/fa';
import McPanel, { McButton } from '@/components/ui/McPanel';
import RotatingText from '@/components/ui/RotatingText';
import characterGif from '@/assets/about_me/character.gif';
import characterStill from '@/assets/about_me/character.png';
import helmetIcon from '@/assets/about_me/armour_icons/helmet.png';
import chestplateIcon from '@/assets/about_me/armour_icons/armour.png';
import leggingsIcon from '@/assets/about_me/armour_icons/leggins.png';
import bootsIcon from '@/assets/about_me/armour_icons/boots.png';
import { educationData } from '@/data/educationData';
import resumePdf from '@/assets/documents/resume.pdf';
import './AboutMe.css';

const TABS = [
    { id: 'player', label: 'Player' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
];

const CONTACTS = [
    { Icon: FaLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/shaunakkarve/' },
    { Icon: FaGithub, label: 'GitHub', href: 'https://github.com/shauncode24' },
    { Icon: FaInstagram, label: 'Instagram', href: 'https://www.instagram.com/shaunak_2005/' },
    { Icon: FaEnvelope, label: 'Email', href: 'mailto:shaunakk05@gmail.com' },
    { Icon: FaPhone, label: 'Phone', href: 'tel:+919152080687' },
];

const INTRO = {
    heading: 'Hey There!',
    paragraphs: [
        "I'm a full-stack developer who enjoys turning rough ideas into things people actually enjoy using.",
        "Animations that land just right, code that doesn't make future-me cry, and interfaces that just make sense. I'm all about making things that work well and feel even better.",
        'Mumbai-based, full-stack focused, perpetually experimenting. I jump between frontend polish and backend logic depending on what needs fixing.',
    ],
};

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

function PlayerTab() {
    const reduceMotion = useReducedMotion();
    const [isGifPlaying, setIsGifPlaying] = useState(false);
    const [gifKey, setGifKey] = useState(0);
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
                <div className="about-book__panel">
                    <h3 className="about-book__heading">{INTRO.heading}</h3>
                    {INTRO.paragraphs.map((text) => (
                        <p key={text} className="about-book__text">{text}</p>
                    ))}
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
            </div>
        </div>
    );
}

function EducationTab() {
    return (
        <div className="about-edu-tab">
            <div className="about-book about-edu">
                <div className="about-book__panel">
                    <h3 className="about-book__heading">Education</h3>
                    <ol className="about-edu__list">
                        {educationData.map((e) => (
                            <li key={e.id} className="about-edu__item">
                                <div className="about-edu__main">
                                    <h4 className="about-edu__school">{e.school}</h4>
                                    <p className="about-edu__program">
                                        {e.program}
                                        <span className="about-edu__score"> | {e.score}</span>
                                    </p>
                                </div>
                                <div className="about-edu__side">
                                    <span className="about-edu__date">{e.date}</span>
                                    <span className="about-edu__loc">{e.location}</span>
                                    {e.current && <span className="about-edu__badge">In progress</span>}
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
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
                    <Icon size={22} aria-hidden="true" className={label === 'Phone' ? 'about-contact__icon--mirror' : undefined} />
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
                {tab === 'education' && <EducationTab />}
                {tab === 'contact' && <ContactTab />}
            </div>
        </McPanel>
    );
}
