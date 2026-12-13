/**
 * configureStore({ reducer: rootReducer, preloadedState, middleware }).
 * middleware: getDefaultMiddleware().concat(openLibraryApi.middleware, dummyJsonApi.middleware)
 *   .prepend(listenerMiddleware.middleware).
 * preloadedState: read favourites + theme from MMKV synchronously (no flicker on start).
 * Export RootState = ReturnType<typeof store.getState>, AppDispatch = typeof store.dispatch.
 *
 * Build on: Day 1 / Day 6
 */
import { configureStore } from '@reduxjs/toolkit';

import { dummyJsonApi } from '@/api/dummyJsonApi';
import { openLibraryApi } from '@/api/openLibraryApi';
import {
  listenerMiddleware,
  loadFavouritesPreloadedState,
  loadThemePreference,
} from '@/store/listeners';

import { rootReducer } from './rootReducer';

const savedFavourites = loadFavouritesPreloadedState();
const savedThemePreference = loadThemePreference();

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: {
    settings: {
      themePreference: savedThemePreference,
    },
    ...(savedFavourites
      ? {
          favourites: {
            ids: savedFavourites.ids,
            entities: savedFavourites.entities,
          },
        }
      : {}),
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .prepend(listenerMiddleware.middleware)
      .concat(dummyJsonApi.middleware, openLibraryApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
