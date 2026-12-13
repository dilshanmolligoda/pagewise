/**
 * State: { themePreference: 'system' | 'light' | 'dark' }. Saved to MMKV by the listener.
 * 
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { ThemePreference } from '@/theme/tokens';

type SettingsState = {
    themePreference: ThemePreference;
};

const initialState: SettingsState = {
    themePreference: 'system',
};

const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        setThemePreference(state, action: PayloadAction<ThemePreference>) {
            state.themePreference = action.payload;
        },
    },
});

export const { setThemePreference } = settingsSlice.actions;
export const settingsReducer = settingsSlice.reducer;
