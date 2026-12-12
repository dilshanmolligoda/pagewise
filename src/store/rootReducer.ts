/**
 * combineReducers: both API slices + auth, favourites, settings, pendingLink.
 *
 * Build on: Day 1 / Day 2
 */
import { combineReducers } from '@reduxjs/toolkit';

import { dummyJsonApi } from '@/api/dummyJsonApi';
import { authReducer } from '@/features/auth/authSlice';

export const rootReducer = combineReducers({
  auth: authReducer,
  [dummyJsonApi.reducerPath]: dummyJsonApi.reducer,
});
