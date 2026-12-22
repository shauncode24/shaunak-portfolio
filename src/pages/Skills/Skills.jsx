import "./Skills.css";
import arrow from "@/assets/skills/crafting_arrow.png";
import craftingBook from "@/assets/skills/crafting_book.png";
import craftingBookSelected from "@/assets/skills/crafting_book_selected.png";
import { useState } from "react";
import { motion } from 'motion/react';
import { FiX } from 'react-icons/fi';
import { skillsData, tabNames, tabIcons } from "@/data/skillsData";
import { useSkillsLogic } from "@/hooks/skills/useSkillsLogic";
import RecipeBook from "@/components/skills/RecipeBook";
import { recipes } from "@/data/skillsData";

const BURST_ANGLES = Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2);
const BURST_COLORS = ["#fcee4b", "#7bed5a", "#ffffff", "#8ee7ff"];

export default function Skills({ onClose }) {
    const {
        activeTab,
        setActiveTab,
        craftingGrid,
        craftedItem,
        hintItem,
        craftBurst,
        discovered,
        selectedSkill,
        isRecipeBookOpen,
        setIsRecipeBookOpen,
        isBookHovered,
        hasOpenedBook,
        wrongCombo,
        showNoRecipe,
        setIsBookHovered,
        isPortrait,
        isMobile,
        isOverlay,
        handleDragStart,
        handleDragOver,
        handleDrop,
        handleSlotClick,
        handleSkillClick,
        quickAdd,
        handleRecipeClick
    } = useSkillsLogic();

    // Hover tooltip (mouse only, follows the cursor)
    const [tooltip, setTooltip] = useState(null);
    const tooltipProps = (name) => ({
        onPointerMove: (e) => {
            if (e.pointerType !== "mouse" || !name) return;
            setTooltip({ name, x: e.clientX, y: e.clientY });
        },
        onPointerLeave: () => setTooltip(null),
    });

    const currentSkills = skillsData[tabNames[activeTab]];

    return (
        <div className="skills-overlay" onClick={onClose}>
            <motion.div
                className={`mc-root ${isPortrait && isMobile ? 'mc-root-mobile-portrait' : ''}`}
                onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.95, opacity: 0, filter: 'blur(10px)' }}
                animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                exit={{ scale: 0.95, opacity: 0, filter: 'blur(10px)' }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
            >
                <button className="skills-mobile-close" onClick={onClose} aria-label="Close">
                    <FiX size={18} />
                </button>
                <RecipeBook
                    discovered={discovered}
                    isOpen={isRecipeBookOpen}
                    onClose={() => setIsRecipeBookOpen(false)}
                    isOverlay={isOverlay}
                    onRecipeClick={handleRecipeClick}
                />

                <div className={`skills-main-container ${isPortrait && isMobile ? 'mobile-portrait' : ''}`}>
                    {isPortrait && isMobile && (
                        <div className="rb-sidebar rb-sidebar-top">
                            {tabNames.slice(0, 3).map((tabName, i) => (
                                <div
                                    key={i}
                                    className={`rb-side-slot rb-side-slot-horizontal ${activeTab === i ? "active" : ""}`}
                                    onClick={() => setActiveTab(i)}
                                >
                                    <img
                                        src={tabIcons[tabName]}
                                        alt={tabName}
                                        className="tab-icon"
                                    />
                                    <span className="tab-label">
                                        {tabName === "frontend" ? "Frontend" :
                                            tabName === "aiml" ? "AI/ML" :
                                                tabName.charAt(0).toUpperCase() + tabName.slice(1)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}

                    {!(isPortrait && isMobile) && (
                        <>
                            <div className="rb-sidebar">
                                {tabNames.slice(0, 3).map((tabName, i) => (
                                    <div
                                        key={i}
                                        className={`rb-side-slot ${activeTab === i ? "active" : ""}`}
                                        onClick={() => setActiveTab(i)}
                                    >
                                        <img
                                            src={tabIcons[tabName]}
                                            alt={tabName}
                                            className="tab-icon"
                                        />
                                        <span className="tab-label">
                                            {tabName === "frontend" ? "Frontend" :
                                                tabName === "aiml" ? "AI/ML" :
                                                    tabName.charAt(0).toUpperCase() + tabName.slice(1)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    <div className="ci-frame">
                        <div className="ci-title">Skills</div>
                        <div className="ci-discovered" title="Recipes you have crafted">
                            Discovered {discovered.size}/{recipes.length}
                        </div>

                        <div className={`ci-crafting-row ${isPortrait && isMobile ? 'mobile-portrait-crafting' : ''}`}>
                            <div
                                className={`ci-slot-1 ci-result-slot-1 ${hasOpenedBook ? '' : 'recipe-book-glow'}`}
                                onClick={() => setIsRecipeBookOpen(!isRecipeBookOpen)}
                                onMouseEnter={() => setIsBookHovered(true)}
                                onMouseLeave={() => setIsBookHovered(false)}
                                style={{ cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 0 }}
                            >
                                <img
                                    src={isBookHovered || isRecipeBookOpen ? craftingBookSelected : craftingBook}
                                    alt="Recipe Book"
                                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                />
                            </div>

                            <div key={`grid-${wrongCombo}`} className={`ci-crafting-grid ${wrongCombo > 0 ? 'is-shaking' : ''}`}>
                                {craftingGrid.map((slot, i) => (
                                    <div
                                        key={i}
                                        className="ci-slot"
                                        onDragOver={handleDragOver}
                                        onDrop={(e) => handleDrop(e, i)}
                                        onClick={() => handleSlotClick(i)}
                                        {...tooltipProps(slot?.name)}
                                        style={{ cursor: slot || selectedSkill ? 'pointer' : 'default', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                                    >
                                        {slot && <img src={slot.icon} alt={slot.name} width="80%" />}
                                    </div>
                                ))}
                            </div>

                            {showNoRecipe && (
                                <div className="skills-no-recipe" role="status">No matching recipe</div>
                            )}

                            <div className="ci-arrow-space">
                                <img src={arrow} alt="arrow" />
                            </div>

                            <div className="ci-slot-2 ci-result-slot">
                                {craftedItem && (
                                    <div className="craft-burst" key={craftBurst} aria-hidden="true">
                                        {BURST_ANGLES.map((a, i) => (
                                            <motion.span
                                                key={i}
                                                className="craft-particle"
                                                style={{ background: BURST_COLORS[i % BURST_COLORS.length] }}
                                                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                                                animate={{ x: Math.cos(a) * 38, y: Math.sin(a) * 38, opacity: 0, scale: 0.4 }}
                                                transition={{ duration: 0.7, ease: "easeOut" }}
                                            />
                                        ))}
                                    </div>
                                )}
                                {!craftedItem && hintItem && (
                                    <div className="crafted-item-content crafted-hint" title="Almost there... one more ingredient">
                                        <img src={hintItem.icon} alt="" className="crafted-item-icon" />
                                        <span className="crafted-item-name">???</span>
                                    </div>
                                )}
                                {craftedItem && (
                                    <motion.div
                                        key={craftBurst}
                                        className="crafted-item-content"
                                        initial={{ scale: 0.5, opacity: 0, y: 0 }}
                                        animate={{ scale: [0.5, 1.25, 0.95, 1], opacity: 1, y: [0, -16, 0, -5, 0] }}
                                        transition={{ duration: 0.55, ease: "easeOut" }}
                                    >
                                        <img src={craftedItem.icon} alt={craftedItem.name} className="crafted-item-icon" />
                                        <span className="crafted-item-name">{craftedItem.name}</span>
                                    </motion.div>
                                )}
                            </div>
                        </div>

                        <div className="ci-title ci-inv-title">Inventory</div>

                        <div className="ci-inventory-grid">
                            {currentSkills.slice(0, 9).map((skill, i) => (
                                <div
                                    key={i}
                                    className={`ci-slot skill-slot ${selectedSkill?.name === skill.name ? "selected" : ""}`}
                                    draggable
                                    onDragStart={(e) => handleDragStart(e, skill)}
                                    onClick={(e) => handleSkillClick(e, skill)}
                                    onDoubleClick={() => quickAdd(skill)}
                                    {...tooltipProps(skill.name)}
                                    style={{ cursor: 'grab' }}
                                >
                                    <img src={skill.icon} alt={skill.name} width="80%" />
                                </div>
                            ))}
                            {Array.from({ length: Math.max(0, 9 - currentSkills.length) }).map((_, i) => (
                                <div key={`empty-${i}`} className="ci-slot" />
                            ))}
                        </div>
                    </div>

                    {!(isPortrait && isMobile) && (
                        <div className="rb-sidebar rb-sidebar-right">
                            {tabNames.slice(3, 6).map((tabName, i) => {
                                const isDisabled = tabName === 'aiml';
                                return (
                                    <div
                                        key={i + 3}
                                        className={`rb-side-slot ${activeTab === i + 3 ? "active" : ""} ${isDisabled ? "disabled-tab" : ""}`}
                                        onClick={() => !isDisabled && setActiveTab(i + 3)}
                                        title={isDisabled ? "In progress, coming soon!" : ""}
                                    >
                                        <img
                                            src={tabIcons[tabName]}
                                            alt={tabName}
                                            className="tab-icon"
                                        />
                                        <span className="tab-label">
                                            {tabName === "frontend" ? "Frontend" :
                                                tabName === "aiml" ? "AI/ML" :
                                                    tabName.charAt(0).toUpperCase() + tabName.slice(1)}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {isPortrait && isMobile && (
                        <div className="rb-sidebar rb-sidebar-bottom">
                            {tabNames.slice(3, 6).map((tabName, i) => {
                                const isDisabled = tabName === 'aiml';
                                return (
                                    <div
                                        key={i + 3}
                                        className={`rb-side-slot rb-side-slot-horizontal ${activeTab === i + 3 ? "active" : ""} ${isDisabled ? "disabled-tab" : ""}`}
                                        onClick={() => !isDisabled && setActiveTab(i + 3)}
                                        title={isDisabled ? "In progress, coming soon!" : ""}
                                    >
                                        <img
                                            src={tabIcons[tabName]}
                                            alt={tabName}
                                            className="tab-icon"
                                        />
                                        <span className="tab-label">
                                            {tabName === "frontend" ? "Frontend" :
                                                tabName === "aiml" ? "AI/ML" :
                                                    tabName.charAt(0).toUpperCase() + tabName.slice(1)}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </motion.div>

            {tooltip && (
                <div className="mc-tooltip" style={{ left: tooltip.x + 14, top: tooltip.y - 44 }}>
                    {tooltip.name}
                </div>
            )}
        </div>
    );
}