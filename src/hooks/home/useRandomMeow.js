import { useEffect } from 'react';
import { catMeow } from '@/audio/sounds';

const MIN_GAP_MS = 25000;
const MAX_GAP_MS = 60000;

// A cat meows somewhere in the room every 25-60 s while the homepage is open. It skips while a
// panel is open or the tab is hidden, and stays silent until the visitor has clicked something.
export const useRandomMeow = (paused = false) => {
    useEffect(() => {
        if (paused) return undefined;
        let timer;
        const schedule = () => {
            timer = setTimeout(() => {
                if (!document.hidden) catMeow();
                schedule();
            }, MIN_GAP_MS + Math.random() * (MAX_GAP_MS - MIN_GAP_MS));
        };
        schedule();
        return () => clearTimeout(timer);
    }, [paused]);
};
