/**
 * useTheme(): reads ThemeContext, throws if used outside ThemeProvider.
 *
 * Build on: Day 1
 */
import { useContext } from 'react';

import { ThemeContext, type ThemeContextValue } from '@/theme/ThemeProvider';

export function useTheme(): ThemeContextValue {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used inside ThemeProvider');
    }
    return context;
}
