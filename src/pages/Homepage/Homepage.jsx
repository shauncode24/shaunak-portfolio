import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './Homepage.css';
import Projects from '../Projects/Projects';
import homepageBg from '@/assets/homepage/homepage.webp';
import AboutMe from '../AboutMe/AboutMe';
import Skills from '../Skills/Skills';
import Experience from '../Experience/Experience';
import chest from '@/assets/homepage/chest.png';
import craftingTable from '@/assets/homepage/crafting_table.png';
import lecturn from '@/assets/homepage/lecturn.png';
import dogGif from '@/assets/homepage/dog.gif';
import dogStill from '@/assets/homepage/dog_still.gif';
import FireplaceEffects from '@/components/effects/SmokeEffect';
import { setPanelOpen } from '@/utils/panelState';
import RoomAtmosphere from '@/components/effects/RoomAtmosphere';
import resumePdf from '@/assets/documents/resume.pdf';
import sign from '@/assets/homepage/item_frame.png';
import expButton from '@/assets/homepage/exp_button.png';
import { projectsData } from '@/data/projectsData';
import { useAboutMeAudio } from '@/hooks/home/useAboutMeAudio';
import { useRandomMeow } from '@/hooks/home/useRandomMeow';
import { backdropMotion } from '@/utils/motion';
import { useDogAnimation } from '@/hooks/home/useDogAnimation';
import { useProjectNavigation } from '@/hooks/home/useProjectNavigation';
import { useAboutMeInteractions } from '@/hooks/home/useAboutMeInteractions';


export default function Homepage({ initialPanel = null }) {
    const [isLoaded, setIsLoaded] = useState(false);

    const {
        isMusicOn,
        toggleMusic,
        actions
    } = useAboutMeAudio();

    const {
        isDogMoving,
        isDogHovered,
        setIsDogHovered
    } = useDogAnimation();

    const {
        currentProjectIndex,
        handleNextProject,
        handlePrevProject
    } = useProjectNavigation(projectsData.length);

    const {
        activeComponent,
        setActiveComponent
    } = useAboutMeInteractions(actions.playChestClose, initialPanel);

    useRandomMeow(Boolean(activeComponent));

    useEffect(() => {
        setPanelOpen(Boolean(activeComponent));
        return () => setPanelOpen(false);
    }, [activeComponent]);

    useEffect(() => {
        const baseTitle = "Shaunak Karve | ";
        switch (activeComponent) {
            case 'projects':
                document.title = baseTitle + "Projects";
                break;
            case 'skills':
                document.title = baseTitle + "Skills";
                break;
            case 'experience':
                document.title = baseTitle + "Experience";
                break;
            case 'about':
                document.title = baseTitle + "About Me";
                break;
            default:
                document.title = baseTitle + "Homepage";
        }
    }, [activeComponent]);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoaded(true), 30);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="homepage-container">
            <div className={`homepage-controls ${isLoaded ? 'appear' : ''}`}>
                <button
                    className={`pixel-button ${isMusicOn ? 'active' : ''}`}
                    onClick={toggleMusic}
                >
                    MUSIC: {isMusicOn ? 'ON' : 'OFF'}
                </button>
            </div>

            <a
                href={resumePdf}
                download="Shaun_Resume.pdf"
                className={`homepage-resume-wrapper ${isLoaded ? 'appear' : ''}`}
            >
                <img src={sign} alt="Resume Sign" className="homepage-sign-img" />
                <span className="homepage-resume-text">RESUME</span>
            </a>

            <div
                className={`homepage-interactive-wrapper exp-wrapper ${isLoaded ? 'appear' : ''}`}
                onClick={() => setActiveComponent('experience')}
            >
                <img
                    src={expButton}
                    className="homepage-overlay homepage-exp-btn"
                    alt="Experience"
                />
                <div className="homepage-label homepage-label-exp">
                    Experience
                </div>
            </div>

            <img
                className={`homepage-background ${isLoaded ? 'appear' : ''}`}
                src={homepageBg}
                alt="Homepage Background"
            />

            <RoomAtmosphere />

            <div className={`homepage-items-container ${isLoaded ? 'appear' : ''}`}>
                <div
                    className="homepage-interactive-wrapper chest-wrapper"
                    data-sfx="chestOpen"
                    onClick={() => setActiveComponent('about')}
                >
                    <img
                        className="homepage-overlay homepage-chest"
                        src={chest}
                        alt="Chest"
                    />
                    <div className="homepage-label homepage-label-chest">
                        About Me
                    </div>
                </div>

                <div
                    className="homepage-interactive-wrapper lecturn-wrapper"
                    onClick={() => setActiveComponent('projects')}
                >
                    <img
                        className="homepage-overlay homepage-lecturn"
                        src={lecturn}
                        alt="Lecturn"
                    />
                    <div className="homepage-label homepage-label-lecturn">
                        Projects
                    </div>
                </div>

                <div
                    className="homepage-interactive-wrapper crafting-wrapper"
                    onClick={() => setActiveComponent('skills')}
                >
                    <img
                        className="homepage-overlay homepage-crafting-table"
                        src={craftingTable}
                        alt="Crafting Table"
                    />
                    <div className="homepage-label homepage-label-crafting">
                        Skills
                    </div>
                </div>

            </div>

            <img
                className={`homepage-dog ${isLoaded ? 'appear' : ''}`}
                src={(isDogMoving || isDogHovered) ? dogGif : dogStill}
                alt="Dog"
                onMouseEnter={() => setIsDogHovered(true)}
                onMouseLeave={() => setIsDogHovered(false)}
                data-sfx="dogBark"
            />




            <div className={`mobile-nav ${isLoaded && !activeComponent ? 'appear' : ''}`}>
                <a
                    href={resumePdf}
                    download="Shaun_Resume.pdf"
                    className="mobile-nav-item"
                >
                    RESUME
                </a>
                <div className="mobile-nav-separator">|</div>
                <div
                    className="mobile-nav-item"
                    onClick={() => setActiveComponent('experience')}
                >
                    EXPERIENCE
                </div>
            </div>

            <div className={`esc-hint ${isLoaded ? 'appear' : ''}`}>
                Press <kbd>ESC</kbd> {activeComponent ? 'to close' : 'for menu'}
            </div>

            <AnimatePresence mode="wait">
                {activeComponent === 'about' && (
                    <motion.div
                        key="about"
                        {...backdropMotion}
                        className="panel-backdrop"
                    >
                        <AboutMe onClose={() => setActiveComponent(null)} />
                    </motion.div>
                )}
                {activeComponent === 'skills' && (
                    <motion.div
                        key="skills"
                        {...backdropMotion}
                        className="panel-backdrop"
                    >
                        <Skills onClose={() => setActiveComponent(null)} />
                    </motion.div>
                )}
                {activeComponent === 'projects' && (
                    <motion.div
                        key="projects"
                        {...backdropMotion}
                        className="panel-backdrop"
                    >
                        <Projects
                            project={projectsData[currentProjectIndex]}
                            onNextProject={handleNextProject}
                            onPrevProject={handlePrevProject}
                            currentPage={currentProjectIndex + 1}
                            totalPages={projectsData.length}
                            onClose={() => setActiveComponent(null)}
                        />
                    </motion.div>
                )}
                {activeComponent === 'experience' && (
                    <motion.div
                        key="experience"
                        {...backdropMotion}
                        className="panel-backdrop"
                    >
                        <Experience onClose={() => setActiveComponent(null)} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
