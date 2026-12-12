/**
 * Context with { mode, colors, preference, setPreference }.
 * preference 'system' follows useColorScheme(); 'light'/'dark' override it.
 * Day 6 (bonus): read/write the preference through the settings slice so it survives restarts.
 * Also builds the React Navigation theme from the tokens.
 *
 * Build on: Day 1
 */
import { DarkTheme, DefaultTheme, type Theme as NavigationTheme } from '@react-navigation/native';
import { createContext, useMemo, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { setThemePreference } from '@/features/settings/settingsSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
    themeColors,
    type ThemeColors,
    type ThemeMode,
    type ThemePreference,
} from '@/theme/tokens';

export type ThemeContextValue = {
    mode: ThemeMode;
    colors: ThemeColors;
    preference: ThemePreference;
    setPreference: (preference: ThemePreference) => void;
    navigationTheme: NavigationTheme;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);

type ThemeProviderProps = {
    children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
    const systemScheme = useColorScheme();
    const dispatch = useAppDispatch();
    const preference = useAppSelector((state) => state.settings.themePreference);

    const mode: ThemeMode =
        preference === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : preference;

    const value = useMemo<ThemeContextValue>(() => {
        const colors = themeColors[mode];
        const baseNavTheme = mode === 'dark' ? DarkTheme : DefaultTheme;

        const navigationTheme: NavigationTheme = {
            ...baseNavTheme,
            dark: mode === 'dark',
            colors: {
                ...baseNavTheme.colors,
                primary: colors.primary,
                background: colors.background,
                card: colors.surface,
                text: colors.textPrimary,
                border: colors.border,
                notification: colors.favourite,
            },
        };

        return {
            mode,
            colors,
            preference,
            setPreference: (next) => {
                dispatch(setThemePreference(next));
            },
            navigationTheme,
        };
    }, [mode, preference, dispatch]);

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}