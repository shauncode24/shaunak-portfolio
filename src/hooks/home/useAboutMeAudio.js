import { useAudioState } from '@/audio/useAudio';
import { setMusicOn, getState, playSample } from '@/audio/audioEngine';
import dogBark from '@/assets/audio/sfx/dog_bark.mp3';
import chestOpenSound from '@/assets/audio/sfx/chest_open.ogg';
import chestCloseSound from '@/assets/audio/sfx/chest_close.ogg';

export const useAboutMeAudio = () => {
    const { musicOn } = useAudioState();

    const toggleMusic = () => setMusicOn(!getState().musicOn);

    return {
        isMusicOn: musicOn,
        toggleMusic,
        actions: {
            playDogBark: () => playSample(dogBark, 0.2),
            playChestOpen: () => playSample(chestOpenSound, 0.2),
            playChestClose: () => playSample(chestCloseSound, 0.2),
        },
    };
};
