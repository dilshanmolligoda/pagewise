/**
 * Auth tokens ONLY, via expo-secure-store (iOS Keychain / Android Keystore).
 * saveTokens(tokens), loadTokens(): Promise<AuthTokens | null>, clearTokens().
 * Never put tokens in MMKV or AsyncStorage (marks are lost for that).
 * 
 */
import type { AuthTokens } from '@/features/auth/types';
import { SECURE_KEYS } from '@/config/constants';
import * as SecureStore from 'expo-secure-store';

export async function saveTokens(tokens: AuthTokens): Promise<void> {
  await SecureStore.setItemAsync(SECURE_KEYS.authTokens, JSON.stringify(tokens));
}

export async function loadTokens(): Promise<AuthTokens | null> {
  const raw = await SecureStore.getItemAsync(SECURE_KEYS.authTokens);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as AuthTokens;
  } catch {
    return null;
  }
}

export async function clearTokens(): Promise<void> {
  await SecureStore.deleteItemAsync(SECURE_KEYS.authTokens);
}
