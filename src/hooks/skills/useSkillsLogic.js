import { useState, useEffect, useRef, useMemo } from "react";
import { skillsData, recipes } from "@/data/skillsData";
import { xpOrb } from "@/audio/sounds";

const DISCOVERED_KEY = "portfolio-discovered-recipes";
const FILL_DELAY_MS = 140;
const BOOK_OPENED_KEY = "portfolio-recipe-book-opened";
const NO_RECIPE_MS = 1800;

const loadBookOpened = () => {
    try {
        return localStorage.getItem(BOOK_OPENED_KEY) === "1";
    } catch {
        return false;
    }
};

const loadDiscovered = () => {
    try {
        const raw = localStorage.getItem(DISCOVERED_KEY);
        return new Set(raw ? JSON.parse(raw) : []);
    } catch {
        return new Set();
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
    const [hasOpenedBook, setHasOpenedBook] = useState(loadBookOpened);
    const [wrongCombo, setWrongCombo] = useState(0);
    const [showNoRecipe, setShowNoRecipe] = useState(false);
    const noRecipeTimer = useRef(null);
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
    useEffect(() => () => clearTimeout(noRecipeTimer.current), []);

    // The recipe book glows until it has been opened once
    const openRecipeBook = (open) => {
        setIsRecipeBookOpen(open);
        if (!open || hasOpenedBook) return;
        setHasOpenedBook(true);
        try {
            localStorage.setItem(BOOK_OPENED_KEY, "1");
        } catch {
            /* storage is optional */
        }
    };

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
                xpOrb();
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

            // Wrong combo: these ingredients can never become any recipe
            const impossible = currentIngredients.length >= 2 &&
                !recipes.some(recipe => isSubMultiset(currentIngredients, recipe.ingredients));
            if (impossible) {
                setWrongCombo(n => n + 1);
                setShowNoRecipe(true);
                clearTimeout(noRecipeTimer.current);
                noRecipeTimer.current = setTimeout(() => setShowNoRecipe(false), NO_RECIPE_MS);
            } else {
                clearTimeout(noRecipeTimer.current);
                setShowNoRecipe(false);
            }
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
        setIsRecipeBookOpen: openRecipeBook,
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
    };
};
