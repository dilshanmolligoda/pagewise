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
} from '@/features/favourites/favouritesSlice';
import { getJSON, setJSON } from '@/services/storage';
import type { RootState } from '@/store';

export const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
    matcher: isAnyOf(toggleFavourite, removeFavourite),
    effect: (_action, api) => {
        const { favourites } = api.getState() as RootState;
        setJSON(STORAGE_KEYS.favourites, {
            ids: favourites.ids,
            entities: favourites.entities,
        });
    },
});

export function loadFavouritesPreloadedState() {
    return getJSON<{
        ids: string[];
        entities: Record<string, import('@/features/favourites/favouritesSlice').FavouriteBook>;
    }>(STORAGE_KEYS.favourites);
}
