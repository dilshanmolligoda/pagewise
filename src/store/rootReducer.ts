/**
 * combineReducers: both API slices + auth, favourites, settings, pendingLink.
 *
 * Build on: Day 1 / Day 2
 */
import { combineReducers } from '@reduxjs/toolkit';

import { dummyJsonApi } from '@/api/dummyJsonApi';
import { openLibraryApi } from '@/api/openLibraryApi';
import { authReducer } from '@/features/auth/authSlice';
import { favouritesReducer } from '@/features/favourites/favouritesSlice';

export const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  [dummyJsonApi.reducerPath]: dummyJsonApi.reducer,
  [openLibraryApi.reducerPath]: openLibraryApi.reducer,
});
