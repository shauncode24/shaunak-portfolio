import { useEffect } from 'react';
import { useAudioState } from '@/audio/useAudio';
import { setAmbience, setMusicOn } from '@/audio/audioEngine';

// Landing page sound: the shared music toggle plus the fire and rain beds.
export const useAudioController = (isRainOn) => {
    const { musicOn } = useAudioState();

    useEffect(() => {
        setAmbience('fire', true);
        return () => setAmbience('fire', false);
    }, []);

    useEffect(() => {
        setAmbience('rain', isRainOn);
        return () => setAmbience('rain', false);
    }, [isRainOn]);

    return { isMusicOn: musicOn, setIsMusicOn: setMusicOn };
};
