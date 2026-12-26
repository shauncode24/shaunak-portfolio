import { useAudioState } from '@/audio/useAudio';
import { setMusicOn, getState } from '@/audio/audioEngine';
import { chestClose } from '@/audio/sounds';

export const useAboutMeAudio = () => {
    const { musicOn } = useAudioState();

    const toggleMusic = () => setMusicOn(!getState().musicOn);

    return {
        isMusicOn: musicOn,
        toggleMusic,
        actions: {
            // Clicks get their sounds from audio/clickSfx.js; this one is for closing with Esc
            playChestClose: chestClose,
        },
    };
};
