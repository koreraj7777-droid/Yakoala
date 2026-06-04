import { create } from 'zustand';

type Locale = 'en' | 'es';

interface AppState {
  targetLanguage: Locale;
  setTargetLanguage: (lang: Locale) => void;
}

export const useAppStore = create<AppState>((set) => ({
  targetLanguage: 'es',
  setTargetLanguage: (targetLanguage) => set({ targetLanguage }),
}));
