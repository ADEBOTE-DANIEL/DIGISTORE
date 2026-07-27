import { useThemeStore } from '../store/themeStore';

export const useColors = () => {
  return useThemeStore((s) => s.colors);
};