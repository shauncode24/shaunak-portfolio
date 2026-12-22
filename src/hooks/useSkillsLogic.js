import { useState, useEffect, useRef, useMemo } from "react";
import { skillsData, recipes } from "@/data/skillsData";

const DISCOVERED_KEY = "portfolio-discovered-recipes";
const FILL_DELAY_MS = 140;

const loadDiscovered = () => {
    try {
        const raw = localStorage.getItem(DISCOVERED_KEY);
        return new Set(raw ? JSON.parse(raw) : []);
    } catch {
        return new Set();
    }
};

// Short, synthesized "level-up" style chime (no audio asset needed)
const playCraftSound = () => {
    try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        const ctx = new Ctx();
        const notes = [523.25, 659.25, 783.99]; // C5 E5 G5
        notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const start = ctx.currentTime + i * 0.07;
            osc.type = "square";
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.exponentialRampToValueAtTime(0.06, start + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);
            osc.connect(gain).connect(ctx.destination);
            osc.start(start);
            osc.stop(start + 0.16);
        });
        setTimeout(() => ctx.close(), 600);
    } catch {
        /* audio is optional */
    }
};

// Multiset check: is `current` fully contained in `full`?
const isSubMultiset = (current, full) => {
    const pool = [...full];
    for (const name of current) {
        const idx = pool.indexOf(name);
        if (idx === -1) return false;
        pool.splice(idx, 1);
    }
    return true;
};

export const useSkillsLogic = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [craftingGrid, setCraftingGrid] = useState(Array(9).fill(null));
    const [craftedItem, setCraftedItem] = useState(null);
    const [hintItem, setHintItem] = useState(null);
    const [craftBurst, setCraftBurst] = useState(0);
    const [discovered, setDiscovered] = useState(loadDiscovered);
    const [selectedSkill, setSelectedSkill] = useState(null);
    const [isRecipeBookOpen, setIsRecipeBookOpen] = useState(false);
    const [isBookHovered, setIsBookHovered] = useState(false);
    const [isPortrait, setIsPortrait] = useState(window.innerHeight > window.innerWidth);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 820);
    const [isOverlay, setIsOverlay] = useState(window.innerWidth < 1024);
    const fillTimers = useRef([]);
    const lastCrafted = useRef(null);

    const allSkills = useMemo(() => Object.values(skillsData).flat(), []);

    const cancelFill = () => {
        fillTimers.current.forEach(clearTimeout);
        fillTimers.current = [];
    };

    useEffect(() => cancelFill, []);

    useEffect(() => {
        const handleResize = () => {
            setIsPortrait(window.innerHeight > window.innerWidth);
            setIsMobile(window.innerWidth <= 820);
            setIsOverlay(window.innerWidth < 1024);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Recipe matching, partial-match hint, craft feedback
    useEffect(() => {
        const currentIngredients = craftingGrid
            .filter(item => item !== null)
            .map(item => item.name)
            .sort();

        const match = recipes.find(recipe => {
            const recipeIngredients = [...recipe.ingredients].sort();
            return JSON.stringify(recipeIngredients) === JSON.stringify(currentIngredients);
        });

        if (match) {
            setCraftedItem({ name: match.result, icon: match.icon });
            setHintItem(null);

            if (lastCrafted.current !== match.result) {
                lastCrafted.current = match.result;
                playCraftSound();
                setCraftBurst(n => n + 1);
                setDiscovered(prev => {
                    if (prev.has(match.result)) return prev;
                    const next = new Set(prev);
                    next.add(match.result);
                    try {
                        localStorage.setItem(DISCOVERED_KEY, JSON.stringify([...next]));
                    } catch {
                        /* storage is optional */
                    }
                    return next;
                });
            }
        } else {
            lastCrafted.current = null;
            setCraftedItem(null);

            // Hint: exactly one ingredient away from a recipe
            const partial = currentIngredients.length >= 2 && recipes.find(recipe =>
                recipe.ingredients.length === currentIngredients.length + 1 &&
                isSubMultiset(currentIngredients, recipe.ingredients)
            );
            setHintItem(partial ? { name: partial.result, icon: partial.icon } : null);
        }
    }, [craftingGrid]);

    const handleDragStart = (e, skill) => {
        e.dataTransfer.setData("skill", JSON.stringify(skill));
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const placeSkill = (skill, index) => {
        cancelFill();
        setCraftingGrid(prev => {
            const next = [...prev];
            next[index] = skill;
            return next;
        });
    };

    const handleDrop = (e, index) => {
        e.preventDefault();
        try {
            const skillDataStr = e.dataTransfer.getData("skill");
            if (skillDataStr) {
                placeSkill(JSON.parse(skillDataStr), index);
            }
        } catch (err) {
            console.error("Drop error", err);
        }
    };

    // Tap/click flow: pick a skill in the inventory, then tap a grid slot to place it.
    // With nothing selected, tapping a grid slot clears it.
    const handleSlotClick = (index) => {
        if (selectedSkill) {
            placeSkill(selectedSkill, index);
            setSelectedSkill(null);
            return;
        }
        cancelFill();
        setCraftingGrid(prev => {
            const next = [...prev];
            next[index] = null;
            return next;
        });
    };

    const handleSkillClick = (e, skill) => {
        // Shift-click: send straight to the first empty slot
        if (e.shiftKey) {
            quickAdd(skill);
            return;
        }
        setSelectedSkill(prev => (prev && prev.name === skill.name ? null : skill));
    };

    // Double-click / shift-click: first empty slot
    const quickAdd = (skill) => {
        cancelFill();
        setSelectedSkill(null);
        setCraftingGrid(prev => {
            const idx = prev.findIndex(s => s === null);
            if (idx === -1) return prev;
            const next = [...prev];
            next[idx] = skill;
            return next;
        });
    };

    // Recipe book click: clear the grid, then place ingredients one by one
    const handleRecipeClick = (recipe) => {
        cancelFill();
        setSelectedSkill(null);
        setCraftingGrid(Array(9).fill(null));
        recipe.ingredients.slice(0, 9).forEach((ingName, idx) => {
            const skill = allSkills.find(s => s.name === ingName);
            if (!skill) return;
            const t = setTimeout(() => {
                setCraftingGrid(prev => {
                    const next = [...prev];
                    next[idx] = skill;
                    return next;
                });
            }, (idx + 1) * FILL_DELAY_MS);
            fillTimers.current.push(t);
        });
    };

    return {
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
    };
};
