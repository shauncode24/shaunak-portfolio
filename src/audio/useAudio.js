import { useSyncExternalStore } from 'react';
import { subscribe, getState } from './audioEngine';

// { musicOn, muted, volume } from the shared audio engine
export const useAudioState = () => useSyncExternalStore(subscribe, getState);
