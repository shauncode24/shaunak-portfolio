import { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import { BsArrowUpRight } from 'react-icons/bs';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';
import projectsBg from '@/assets/projects/ui/lecturn_page.png';
import projectsBgWide from '@/assets/projects/ui/lecturn_page_extended.png';
import projectFrame from '@/assets/projects/ui/project_frame.png';
import skillsIcon from '@/assets/projects/ui/skills_icon.png';
import whyIcon from '@/assets/projects/ui/why_icon.png';
import buttonTemplate from '@/assets/ui/button_template.png';
import pageButton from '@/assets/projects/ui/page_button.png';
import pageButtonHover from '@/assets/projects/ui/page_button_hover.png';
import { motion, AnimatePresence } from 'motion/react';
import { pageTurn } from '@/audio/sounds';

// Desktop uses the wide book art (1717x810). It is laid out at a fixed 1240x585 "stage" and the
// whole stage is scaled to fit the window, so text and art always keep the same proportions.
// Tablets and phones keep the original portrait book (584x720) with its own responsive CSS.
const BOOK_WIDTH = 1240;
const BOOK_HEIGHT = 585;
const MIN_BOOK_SCALE = 0.5;
const MAX_BOOK_SCALE = 1.5;

function getBookLayout() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (w <= 1024 || w <= h) return { wide: false, scale: 1 };
    const fit = Math.min((w * 0.95) / BOOK_WIDTH, (h * 0.92) / BOOK_HEIGHT);
    return { wide: true, scale: Math.max(MIN_BOOK_SCALE, Math.min(fit, MAX_BOOK_SCALE)) };
}

// Slide direction for the "page turn": next slides in from the right, previous from the left.
const pageVariants = {
    enter: (dir) => ({ opacity: 0, x: dir * 28 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir * -28 }),
};

export default function Projects({ project, onNextProject, onPrevProject, currentPage, totalPages, onClose }) {
    const [direction, setDirection] = useState(1);
    const [layout, setLayout] = useState(getBookLayout);

    useEffect(() => {
        const handleResize = () => setLayout(getBookLayout());
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Mouse/touch presses on the page buttons get their page-turn sound from audio/clickSfx.js
    // (data-sfx="pageTurn"), so only keyboard turns play it here.
    const goNext = (fromKey = false) => {
        setDirection(1);
        if (fromKey) pageTurn();
        onNextProject();
    };

    const goPrev = (fromKey = false) => {
        setDirection(-1);
        if (fromKey) pageTurn();
        onPrevProject();
    };

    // Arrow keys turn the page
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowRight') goNext(true);
            if (e.key === 'ArrowLeft') goPrev(true);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    });

    const isLive = Boolean(project.link);
    const stack = project.technologies;
    const highlights = project.highlights
        ?? project.features.slice(0, 4).map((f) => f.split(' – ')[0]);

    return (
        <div className="projects-container" onClick={onClose}>
            <div className="projects-scaler" style={{ transform: `scale(${layout.scale})` }}>
            <motion.div
                className={`projects-wrapper${layout.wide ? ' is-wide' : ''}`}
                onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.95, opacity: 0, filter: 'blur(10px)' }}
                animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                exit={{ scale: 0.95, opacity: 0, filter: 'blur(10px)' }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
            >
                <button className="projects-mobile-close" onClick={onClose} aria-label="Close">
                    <FiX size={20} />
                </button>
                <img
                    className={`projects-background${layout.wide ? ' projects-background-wide' : ''}`}
                    src={layout.wide ? projectsBgWide : projectsBg}
                    alt=""
                />
                <div className="projects-content">
                    <AnimatePresence mode="wait" initial={false} custom={direction}>
                        <motion.div
                            key={project.title}
                            className="project-display-div"
                            custom={direction}
                            variants={pageVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.18, ease: "easeOut" }}
                        >
                            <header className="project-header">
                                <div className="project-heading">
                                    <h2 className="project-title">{project.title}</h2>
                                </div>
                                <div className="project-actions" style={{ '--btn-tex': `url(${buttonTemplate})` }}>
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-action-btn"
                                    >
                                        <FaGithub className="project-btn-icon" aria-hidden="true" />
                                        <span>GitHub</span>
                                        <BsArrowUpRight className="project-btn-arrow" aria-hidden="true" />
                                    </a>
                                    {isLive ? (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="project-action-btn"
                                        >
                                            Live Demo
                                        </a>
                                    ) : null}
                                </div>
                            </header>

                            <div className="project-left">
                            <div className="project-preview" style={{ '--project-frame': `url(${projectFrame})` }}>
                                {project.video ? (
                                    <video
                                        key={project.video + project.title}
                                        className="project-image"
                                        src={project.video}
                                        poster={project.preview}
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        preload="auto"
                                        aria-label={`${project.title} demo video`}
                                    />
                                ) : (
                                    <img src={project.preview} alt={`${project.title} preview`} className="project-image" />
                                )}
                            </div>

                            <section className="project-tech">
                                <img src={skillsIcon} alt="" className="project-tech-icon" />
                                <h3 className="project-tech-label">Built with</h3>
                                <span className="project-tech-divider" aria-hidden="true" />
                                <ul className="project-tech-list">
                                    {stack.map((tech) => (
                                        <li key={tech}>{tech}</li>
                                    ))}
                                </ul>
                            </section>
                            </div>

                            <p className="project-description">
                                {project.summary ?? project.description}
                            </p>

                            <section className="project-highlights">
                                <h3 className="project-section-label">Highlights</h3>
                                <ul>
                                    {highlights.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </section>

                            {project.why && (
                                <section className="project-why">
                                    <img src={whyIcon} alt="" className="project-why-icon" />
                                    <h3 className="project-why-label">Why I Built It</h3>
                                    <span className="project-why-divider" aria-hidden="true" />
                                    <p>{project.why}</p>
                                </section>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
                <div className="page-counter">
                    Project {currentPage} of {totalPages}
                </div>
                <img
                    className="page-button"
                    src={pageButton}
                    alt="Next Project"
                    role="button"
                    tabIndex={0}
                    data-sfx="pageTurn"
                    onClick={() => goNext()}
                    onKeyDown={(e) => { if (e.key === 'Enter') goNext(true); }}
                    onMouseEnter={(e) => e.currentTarget.src = pageButtonHover}
                    onMouseLeave={(e) => e.currentTarget.src = pageButton}
                />
                <img
                    className="page-button page-button-prev"
                    src={pageButton}
                    alt="Previous Project"
                    role="button"
                    tabIndex={0}
                    data-sfx="pageTurn"
                    onClick={() => goPrev()}
                    onKeyDown={(e) => { if (e.key === 'Enter') goPrev(true); }}
                    onMouseEnter={(e) => e.currentTarget.src = pageButtonHover}
                    onMouseLeave={(e) => e.currentTarget.src = pageButton}
                />
            </motion.div>
            </div>
        </div>
    );
}
