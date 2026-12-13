/**
 * createListenerMiddleware(). When a favourites or settings action runs,
 * write the new state to MMKV (services/storage). Keeps persistence out of reducers.
 *
 */
import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';

import { STORAGE_KEYS } from '@/config/constants';
import {
  removeFavourite,
  toggleFavourite,
  type FavouriteBook,
} from '@/features/favourites/favouritesSlice';
import { setThemePreference } from '@/features/settings/settingsSlice';
import { getJSON, setJSON } from '@/services/storage';
import type { ThemePreference } from '@/theme/tokens';

type FavouritesPersistedState = {
  favourites: {
    ids: string[];
    entities: Record<string, FavouriteBook | undefined>;
  };
};

export const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  matcher: isAnyOf(toggleFavourite, removeFavourite),
  effect: (_action, api) => {
    const { favourites } = api.getState() as FavouritesPersistedState;
    setJSON(STORAGE_KEYS.favourites, {
      ids: favourites.ids,
      entities: favourites.entities,
    });
  },
});

listenerMiddleware.startListening({
  actionCreator: setThemePreference,
  effect: (action) => {
    setJSON(STORAGE_KEYS.themePreference, action.payload);
  },
});

export function loadFavouritesPreloadedState() {
  return getJSON<{
    ids: string[];
    entities: Record<string, FavouriteBook>;
  }>(STORAGE_KEYS.favourites);
}

export function loadThemePreference(): ThemePreference {
  return getJSON<ThemePreference>(STORAGE_KEYS.themePreference) ?? 'system';
}
