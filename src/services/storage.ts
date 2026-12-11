/**
 * One MMKV instance + typed helpers: getJSON<T>(key), setJSON(key, value), remove(key).
 * react-native-mmkv v4: import { createMMKV } from 'react-native-mmkv'; const storage = createMMKV();
 * (v3 used `new MMKV()`: check the README of the version you installed.)
 * Holds: user profile, favourites, theme preference. Nothing secret.
 *
 * Build on: Day 1
 */
import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV();

/** Returns the parsed value, or null if the key is missing or the stored JSON is corrupt. */
export function getJSON<T>(key: string): T | null {
  const value = storage.getString(key);
  if (value === undefined) {
    return null;
  }
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

export function setJSON<T>(key: string, value: T): void {
  storage.set(key, JSON.stringify(value));
}

export function remove(key: string): void {
  storage.remove(key);
}
