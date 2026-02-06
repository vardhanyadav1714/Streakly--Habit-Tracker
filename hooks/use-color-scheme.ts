import { useHabitStore } from '@/store/useHabitStore';
import { useColorScheme as useNativeColorScheme } from 'react-native';

export function useColorScheme() {
    const systemTheme = useNativeColorScheme();
    const theme = useHabitStore((state) => state.theme);

    if (theme === 'system') return systemTheme;
    return theme;
}
