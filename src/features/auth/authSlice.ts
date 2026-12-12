/**
 * State: { user, token, status: 'idle'|'loading'|'failed', error, restoring }.
 * Reducers handle the thunks' pending/fulfilled/rejected cases. logout clears everything.
 * 
 */
import { createSlice } from '@reduxjs/toolkit';

import type { AuthUser } from '@/features/auth/types';
import { login, logout, restoreSession } from '@/features/auth/authThunks';

type AuthStatus = 'idle' | 'loading' | 'failed';

type AuthState = {
    user: AuthUser | null;
    token: string | null;
    status: AuthStatus;
    error: string | null;
    restoring: boolean;
};

const initialState: AuthState = {
    user: null,
    token: null,
    status: 'idle',
    error: null,
    restoring: true,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        clearAuthError(state) {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.status = 'idle';
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.error = null;
            })
            .addCase(login.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload ?? 'Login failed';
            })
            .addCase(restoreSession.pending, (state) => {
                state.restoring = true;
            })
            .addCase(restoreSession.fulfilled, (state, action) => {
                state.restoring = false;
                state.user = action.payload?.user ?? null;
                state.token = action.payload?.token ?? null;
            })
            .addCase(restoreSession.rejected, (state) => {
                state.restoring = false;
                state.user = null;
                state.token = null;
            })
            .addCase(logout.fulfilled, (state) => {
                state.user = null;
                state.token = null;
                state.status = 'idle';
                state.error = null;
            });
    },
});

export const { clearAuthError } = authSlice.actions;
export const authReducer = authSlice.reducer;
