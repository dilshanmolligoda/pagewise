/**
 * Auth tokens ONLY, via expo-secure-store (iOS Keychain / Android Keystore).
 * saveTokens(tokens), loadTokens(): Promise<AuthTokens | null>, clearTokens().
 * Never put tokens in MMKV or AsyncStorage (marks are lost for that).
 *
 * Build on: Day 2
 */
import type { AuthTokens } from '@/features/auth/types';
import * as ExpoSecureStore from 'expo-secure-store';

export { expoSecureStore };

const expoSecureStore = {
  saveTokens: async (tokens: AuthTokens) => {
    await ExpoSecureStore.setItemAsync('authTokens', JSON.stringify(tokens));
  },
  loadTokens: async () => {
    const tokens = await ExpoSecureStore.getItemAsync('authTokens');
    return tokens ? JSON.parse(tokens) : null;
  },
  clearTokens: async () => {
    await ExpoSecureStore.deleteItemAsync('authTokens');
  },
};
