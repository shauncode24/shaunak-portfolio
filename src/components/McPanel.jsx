import { useEffect, useRef, useId } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import './McPanel.css';

/**
 * McPanel - the shared Minecraft inventory-style window.
 *
 * Usage:
 *   <McPanel title="About Me" onClose={close}>
 *     ...content...
 *   </McPanel>
 *
 * Props
 *   title            Header text (pixel font). Also used as the dialog's accessible name.
 *   onClose          Called on the X button, Esc and backdrop click. Omit for a non-dismissable panel.
 *   variant          'gray' (default, inventory) | 'dark' (recipe-book / advancement) | 'parchment' (written book)
 *   width            Any CSS width. Default: min(92vw, 880px)
 *   overlay          Render the dimmed full-screen backdrop (default true). Set false to embed the frame.
 *   closeOnBackdrop  Click outside closes the panel (default true)
 *   closeOnEsc       Esc closes the panel (default true)
 *   headerExtra      Node rendered in the header between title and close button (tabs, counters)
 *   className        Extra class on the frame
 *   bodyClassName    Extra class on the scrollable body
 */
export default function McPanel({
    title,
    onClose,
    variant = 'gray',
    width,
    overlay = true,
    closeOnBackdrop = true,
    closeOnEsc = true,
    headerExtra = null,
    className = '',
    bodyClassName = '',
    children,
}) {
    const frameRef = useRef(null);
    const titleId = useId();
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

    // Move focus into the panel on open, restore it on close
    useEffect(() => {
        const previous = document.activeElement;
        frameRef.current?.focus({ preventScroll: true });
        return () => {
            if (previous && typeof previous.focus === 'function') {
                previous.focus({ preventScroll: true });
            }
        };
    }, []);

    const frame = (
        <motion.div
            ref={frameRef}
            className={`mc-panel mc-panel--${variant} ${className}`.trim()}
            style={width ? { '--mc-panel-width': width } : undefined}
            role="dialog"
            aria-modal={overlay ? 'true' : undefined}
            aria-labelledby={title ? titleId : undefined}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            initial={reduceMotion ? { opacity: 0 } : { scale: 0.94, opacity: 0, y: 8 }}
            animate={reduceMotion ? { opacity: 1 } : { scale: 1, opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { scale: 0.94, opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
        >
            {(title || headerExtra || onClose) && (
                <div className="mc-panel__header">
                    {title && (
                        <h2 id={titleId} className="mc-panel__title">
                            {title}
                        </h2>
                    )}
                    {headerExtra && <div className="mc-panel__header-extra">{headerExtra}</div>}
                    {onClose && (
                        <button
                            type="button"
                            className="mc-panel__close"
                            onClick={onClose}
                            aria-label="Close"
                        >
                            <span aria-hidden="true">X</span>
                        </button>
                    )}
                </div>
            )}
            <div className={`mc-panel__body ${bodyClassName}`.trim()}>{children}</div>
        </motion.div>
    );

    if (!overlay) return frame;

    return (
        <div
            className="mc-panel-backdrop"
            onClick={closeOnBackdrop && onClose ? onClose : undefined}
        >
            {frame}
        </div>
    );
}

/**
 * McSlot - the dark inset square used for inventory slots, icons and thumbnails.
 * Renders a <button> when onClick is given (keyboard accessible), otherwise a <div>.
 *
 *   size    px number or CSS length (default 64)
 *   active  highlighted (white outline) state
 */
export function McSlot({ size = 64, active = false, onClick, className = '', children, ...rest }) {
    const Tag = onClick ? 'button' : 'div';
    const dim = typeof size === 'number' ? `${size}px` : size;
    return (
        <Tag
            type={onClick ? 'button' : undefined}
            className={`mc-slot ${active ? 'is-active' : ''} ${onClick ? 'is-clickable' : ''} ${className}`.trim()}
            style={{ '--mc-slot-size': dim }}
            onClick={onClick}
            {...rest}
        >
            {children}
        </Tag>
    );
}

/**
 * McButton - vanilla gray button (hover = light with white outline, pressed = dark).
 *
 *   variant  'default' | 'danger'
 */
export function McButton({ variant = 'default', className = '', children, ...rest }) {
    return (
        <button
            type="button"
            className={`mc-button-ui mc-button-ui--${variant} ${className}`.trim()}
            {...rest}
        >
            {children}
        </button>
    );
}
