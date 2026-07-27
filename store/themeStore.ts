import { create } from 'zustand';
import { DarkColors, LightColors } from '../constants/theme';

interface ThemeState {
  isDark: boolean;
  colors: typeof DarkColors;
  toggle: () => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  isDark: true,
  colors: DarkColors,
  toggle: () => {
    const isDark = !get().isDark;
    set({ isDark, colors: isDark ? DarkColors : LightColors });
  },
}));