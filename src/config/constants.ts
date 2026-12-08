/** App-wide constants. UI text lives here, not inside components. */

export const APP_NAME = 'Pagewise';

// ---- Deep links (twist). Keep the scheme in sync with app.config.ts.
export const DEEP_LINK_SCHEME = 'pagewise';
export const DEEP_LINK_PREFIX = `${DEEP_LINK_SCHEME}://`;
/** Open Library work IDs look like OL45804W. */
export const WORK_ID_PATTERN = /^OL\d+W$/;

// ---- Storage keys
/** expo-secure-store (Keychain / Keystore). Only things that grant access go here. */
export const SECURE_KEYS = {
  authTokens: 'pagewise.authTokens',
} as const;

/** MMKV. Everyday app data, nothing secret. */
export const STORAGE_KEYS = {
  user: 'pagewise.user',
  favourites: 'pagewise.favourites',
  themePreference: 'pagewise.themePreference',
} as const;

// ---- Lists
export const PAGE_SIZE = 20;

// ---- Messages
export const ERROR_MESSAGES = {
  generic: 'Something went wrong. Please try again.',
  network: 'No internet connection. Check your connection and try again.',
  timeout: 'The server took too long to respond. Please try again.',
  invalidLink: 'That link does not point to a valid book.',
} as const;
