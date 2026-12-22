import { useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import './McPanel.css';

/**
 * McPanel - a full-screen Minecraft menu screen, modelled on the Create World screen:
 * blurred dark world behind, a tab bar on top, a divider line, centred content,
 * a divider line, and stone buttons in the footer.
 *
 * Usage:
 *   <McPanel
 *     title="About Me"
 *     tabs={[{ id: 'a', label: 'Player' }, { id: 'b', label: 'Stats' }]}
 *     activeTab={tab}
 *     onTabChange={setTab}
 *     onClose={close}
 *   >
 *     ...content for the active tab...
 *   </McPanel>
 *
 * Props
 *   title        Accessible name. Shown centred in the top bar when no tabs are given.
 *   tabs         [{ id, label }]. Renders the tab bar (active tab = open, white underline).
 *   activeTab    id of the active tab.
 *   onTabChange  (id) => void. Arrow keys move between tabs too.
 *   onClose      Called by the default footer button and by Esc.
 *   footer       undefined = one default "Done" button (when onClose is set);
 *                false = no footer; node = custom footer buttons.
 *   closeLabel   Label of the default footer button (default "Done").
 *   closeOnEsc   Esc closes the screen (default true).
 *   className / bodyClassName   Extra classes on the screen / on the content column.
 */
export default function McPanel({
    title,
    tabs,
    activeTab,
    onTabChange,
    onClose,
    footer,
    closeLabel = 'Done',
    closeOnEsc = true,
    className = '',
    bodyClassName = '',
    children,
}) {
    const screenRef = useRef(null);
    const tablistRef = useRef(null);
    const reduceMotion = useReducedMotion();

    // Esc to close
    useEffect(() => {
        if (!onClose || !closeOnEsc) return undefined;
        const onKey = (e) => {
            if (e.key === 'Escape') {
                e.stopPropagation();
                onClose();
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose, closeOnEsc]);

    // Move focus into the screen on open, restore it on close
    useEffect(() => {
        const previous = document.activeElement;
        screenRef.current?.focus({ preventScroll: true });
        return () => {
            if (previous && typeof previous.focus === 'function') {
                previous.focus({ preventScroll: true });
            }
        };
    }, []);

    // Left/Right arrows move between tabs
    const onTabKeyDown = useCallback(
        (e) => {
            if (!tabs || !onTabChange) return;
            if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
            e.preventDefault();
            const i = tabs.findIndex((t) => t.id === activeTab);
            const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
            onTabChange(next.id);
            requestAnimationFrame(() => {
                tablistRef.current?.querySelector(`[data-tab="${next.id}"]`)?.focus();
            });
        },
        [tabs, activeTab, onTabChange],
    );

    let footerContent = null;
    if (footer === undefined) {
        footerContent = onClose ? <McButton onClick={onClose}>{closeLabel}</McButton> : null;
    } else if (footer !== false) {
        footerContent = footer;
    }

    return (
        <motion.div
            ref={screenRef}
            className={`mc-screen ${className}`.trim()}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.16, ease: 'easeOut' }}
        >
            <header className="mc-screen__bar">
                {tabs && tabs.length > 0 ? (
                    <div
                        className="mc-screen__tabs"
                        role="tablist"
                        aria-label={title}
                        ref={tablistRef}
                        onKeyDown={onTabKeyDown}
                    >
                        <div className="mc-screen__tabfill" />
                        {tabs.map((t) => {
                            const active = t.id === activeTab;
                            return (
                                <div key={t.id} className={`mc-screen__tabcell ${active ? 'is-active' : ''}`}>
                                    <button
                                        type="button"
                                        role="tab"
                                        data-tab={t.id}
                                        aria-selected={active}
                                        tabIndex={active ? 0 : -1}
                                        className="mc-screen__tab"
                                        onClick={() => onTabChange?.(t.id)}
                                    >
                                        <span className="mc-screen__tab-label">{t.label}</span>
                                    </button>
                                </div>
                            );
                        })}
                        <div className="mc-screen__tabfill" />
                    </div>
                ) : (
                    <h2 className="mc-screen__bar-title">{title}</h2>
                )}
            </header>

            <div className="mc-screen__body">
                <div className={`mc-screen__content ${bodyClassName}`.trim()}>{children}</div>
            </div>

            {footerContent && <footer className="mc-screen__footer">{footerContent}</footer>}
        </motion.div>
    );
}

/**
 * McButton - the stone-textured menu button (hover = white outline, pressed = inverted bevel,
 * disabled = dark). Pass as="a" with href to render a link that looks like a button.
 *
 *   wide  true = the wide centred menu-button width used for stacked option lists
 */
export function McButton({ as, wide = false, className = '', children, ...rest }) {
    const Tag = as || 'button';
    return (
        <Tag
            type={Tag === 'button' ? 'button' : undefined}
            className={`mc-button-ui ${wide ? 'mc-button-ui--wide' : ''} ${className}`.trim()}
            {...rest}
        >
            {children}
        </Tag>
    );
}

/**
 * McSlot - dark inset square for icons and thumbnails. <button> when onClick is given,
 * <a> with as="a", otherwise <div>.
 *
 *   size    px number or CSS length (default 64)
 *   active  highlighted (white border) state
 */
export function McSlot({ as, size = 64, active = false, onClick, className = '', children, ...rest }) {
    const Tag = as || (onClick ? 'button' : 'div');
    const interactive = Boolean(onClick) || Tag === 'a' || Tag === 'button';
    const dim = typeof size === 'number' ? `${size}px` : size;
    return (
        <Tag
            type={Tag === 'button' ? 'button' : undefined}
            className={`mc-slot ${active ? 'is-active' : ''} ${interactive ? 'is-clickable' : ''} ${className}`.trim()}
            style={{ '--mc-slot-size': dim }}
            onClick={onClick}
            {...rest}
        >
            {children}
        </Tag>
    );
}

/**
 * McTooltip - vanilla item tooltip (dark purple box, white name, purple italic lore).
 * Shows on hover and on keyboard focus of anything inside it.
 *
 *   title      Item name (white)
 *   lore       Optional second line (purple italic)
 *   placement  'top' (default) | 'bottom'
 */
export function McTooltip({ title, lore, placement = 'top', className = '', children }) {
    return (
        <span className={`mc-tooltip mc-tooltip--${placement} ${className}`.trim()}>
            {children}
            <span className="mc-tooltip__box" role="tooltip">
                <span className="mc-tooltip__title">{title}</span>
                {lore && <span className="mc-tooltip__lore">{lore}</span>}
            </span>
        </span>
    );
}
