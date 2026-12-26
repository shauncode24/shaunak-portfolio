import { useState, useEffect, useRef, Fragment } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FiX } from 'react-icons/fi';
import './Experience.css';
import expBg from '@/assets/experience/exp_bg.png';
import iconNew from '@/assets/experience/icon_new_exp.png';
import iconNew2 from '@/assets/experience/icon_new_exp_2.png';
import iconStart from '@/assets/experience/icon_start_exp.png';
import ExperienceDetail from '@/components/experience/ExperienceDetail';
import { levelUp } from '@/audio/sounds';
import { experienceData, getLevel, getXpProgress } from '@/data/experienceData';

// Each experience gets its own frame icon so the nodes read as different advancements.
const NODE_ICONS = [iconNew, iconNew2];

export default function Experience({ onClose }) {
    const [selectedExperience, setSelectedExperience] = useState(null);

    // Level = internships; fill = progress through the latest one (see experienceData.js)
    const level = getLevel();
    const xpProgress = getXpProgress();

    // Level-up sound when the XP bar finishes filling; once per opening, not again when
    // coming back from an experience's detail screen
    const leveledUp = useRef(false);
    const handleXpFilled = () => {
        if (leveledUp.current) return;
        leveledUp.current = true;
        levelUp();
    };

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                if (selectedExperience) {
                    setSelectedExperience(null);
                } else {
                    onClose();
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose, selectedExperience]);

    return (
        <div
            className="experience-container"
            onClick={(e) => {
                // Only a click on the backdrop itself closes; clicks inside the detail screen do not
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <AnimatePresence mode="wait">
                {!selectedExperience ? (
                    <motion.div
                        key="map"
                        className="experience-content-wrapper"
                        onClick={(e) => e.stopPropagation()}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                        <button className="experience-mobile-close" onClick={onClose} aria-label="Close">
                            <FiX size={18} />
                        </button>
                        <div
                            className="experience-panel"
                            style={{ backgroundImage: `url(${expBg})` }}
                        >
                            <div className="experience-content-container">
                                <div className="experience-node experience-node-start">
                                    <img src={iconStart} alt="" className="exp-icon" />
                                    <span className="exp-caption">
                                        <span className="exp-label">Start</span>
                                    </span>
                                </div>

                                {experienceData.map((exp, i) => (
                                    <Fragment key={exp.id}>
                                        <div className="experience-connector-line" />
                                        <button
                                            type="button"
                                            className="experience-node experience-node-new"
                                            onClick={() => setSelectedExperience(exp)}
                                            aria-label={`${exp.advancement}, ${exp.shortDate}. Open details`}
                                        >
                                            <div className="exp-icon-container">
                                                <img src={NODE_ICONS[i % NODE_ICONS.length]} alt="" className="exp-icon" />
                                                <img src={exp.companyLogo} alt="" className="exp-logo-overlay" />
                                            </div>
                                            <span className="exp-caption">
                                                <span className="exp-label exp-label--title">{exp.advancement}</span>
                                                {exp.nodeLabel && <span className="exp-label">{exp.nodeLabel}</span>}
                                                <span className="exp-date">{exp.shortDate}</span>
                                            </span>
                                        </button>
                                    </Fragment>
                                ))}
                            </div>

                            <div
                                className="exp-xp"
                                role="img"
                                aria-label={`Level ${level}, ${Math.round(xpProgress * 100)}% to the next`}
                            >
                                <span className="exp-xp__level">{level}</span>
                                <div className="exp-xp__bar">
                                    <motion.div
                                        className="exp-xp__fill"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${xpProgress * 98.9}%` }}
                                        transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
                                        onAnimationComplete={handleXpFilled}
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <ExperienceDetail
                        key="detail"
                        experience={selectedExperience}
                        onClose={() => setSelectedExperience(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
