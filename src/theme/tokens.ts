import type { TextStyle } from 'react-native';

/** Every colour, spacing value and text style used in the app comes from this file. */

export type ThemeMode = 'light' | 'dark';
export type ThemePreference = ThemeMode | 'system';

export type ThemeColors = {
  background: string;
  surface: string;
  surfaceAlt: string;
  textPrimary: string;
  textSecondary: string;
  primary: string;
  onPrimary: string;
  border: string;
  danger: string;
  success: string;
  favourite: string;
};

export const lightColors: ThemeColors = {
  background: '#F7F5F2',
  surface: '#FFFFFF',
  surfaceAlt: '#EFEBE6',
  textPrimary: '#1C1B1A',
  textSecondary: '#6B6660',
  primary: '#1F6F6B',
  onPrimary: '#FFFFFF',
  border: '#E2DDD6',
  danger: '#C62828',
  success: '#2E7D32',
  favourite: '#D64545',
};

export const darkColors: ThemeColors = {
  background: '#141311',
  surface: '#1E1C1A',
  surfaceAlt: '#2A2724',
  textPrimary: '#F2EFEA',
  textSecondary: '#A8A29A',
  primary: '#4FB3AC',
  onPrimary: '#0E1A19',
  border: '#33302C',
  danger: '#EF5350',
  success: '#66BB6A',
  favourite: '#FF6B6B',
};

export const themeColors: Record<ThemeMode, ThemeColors> = {
  light: lightColors,
  dark: darkColors,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  pill: 999,
} as const;

export const typography = {
  display: { fontSize: 28, lineHeight: 34, fontWeight: '700' },
  title: { fontSize: 20, lineHeight: 26, fontWeight: '700' },
  subtitle: { fontSize: 16, lineHeight: 22, fontWeight: '600' },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
  button: { fontSize: 16, lineHeight: 20, fontWeight: '600' },
} satisfies Record<string, TextStyle>;

export const iconSize = {
  sm: 16,
  md: 20,
  lg: 24,
} as const;

/** 48 dp on Android (44 pt on iOS). Used as minHeight/minWidth for every pressable. */
export const MIN_TOUCH_TARGET = 48;
