/**
 * login: call the login mutation -> saveTokens (SecureStore) -> save user (MMKV).
 * restoreSession: loadTokens -> if found, load user and sign in; else signed out.
 * logout: clearTokens + remove user + reset the API caches.
 */
import { createAsyncThunk } from '@reduxjs/toolkit';

import { getErrorMessage } from '@/api/getErrorMessage';
import { STORAGE_KEYS } from '@/config/constants';
import { authApi } from '@/features/auth/api/authApi';
import type { AuthUser } from '@/features/auth/types';
import type { LoginFormValues } from '@/features/auth/validation';
import { clearTokens, loadTokens, saveTokens } from '@/services/secureStorage';
import { getJSON, remove, setJSON } from '@/services/storage';
import type { AppDispatch, RootState } from '@/store';

type LoginResult = {
  user: AuthUser;
  token: string;
};

export const login = createAsyncThunk<
  LoginResult,
  LoginFormValues,
  { dispatch: AppDispatch; state: RootState; rejectValue: string }
>('auth/login', async (credentials, { dispatch, rejectWithValue }) => {
  try {
    const result = await dispatch(
      authApi.endpoints.login.initiate({
        username: credentials.username,
        password: credentials.password,
      }),
    );

    if ('error' in result) {
      return rejectWithValue(getErrorMessage(result.error));
    }

    const data = result.data;
    const user: AuthUser = {
      id: data.id,
      username: data.username,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      image: data.image,
    };

    await saveTokens({
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    });
    setJSON(STORAGE_KEYS.user, user);

    return { user, token: data.accessToken };
  } catch {
    return rejectWithValue('Login failed');
  }
});

export const restoreSession = createAsyncThunk<LoginResult | null, void, { rejectValue: string }>(
  'auth/restoreSession',
  async () => {
    const tokens = await loadTokens();
    if (!tokens?.accessToken) {
      return null;
    }

    const user = getJSON<AuthUser>(STORAGE_KEYS.user);
    if (!user) {
      await clearTokens();
      return null;
    }

    return { user, token: tokens.accessToken };
  },
);

export const logout = createAsyncThunk<void, void, { dispatch: AppDispatch }>(
  'auth/logout',
  async (_arg, { dispatch }) => {
    await clearTokens();
    remove(STORAGE_KEYS.user);
    dispatch(authApi.util.resetApiState());
  },
);
