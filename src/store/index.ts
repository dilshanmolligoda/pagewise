/**
 * configureStore({ reducer: rootReducer, preloadedState, middleware }).
 * middleware: getDefaultMiddleware().concat(openLibraryApi.middleware, dummyJsonApi.middleware)
 *   .prepend(listenerMiddleware.middleware).
 * preloadedState: read favourites + theme from MMKV synchronously (no flicker on start).
 * Export RootState = ReturnType<typeof store.getState>, AppDispatch = typeof store.dispatch.
 *
 * Build on: Day 1
 */
import { configureStore } from '@reduxjs/toolkit';

import { rootReducer } from './rootReducer';

export const store = configureStore({
    reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
