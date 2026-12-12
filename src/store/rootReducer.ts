/**
 * combineReducers: both API slices + auth, favourites, settings, pendingLink.
 * 
 */
import { combineReducers } from '@reduxjs/toolkit';

import { dummyJsonApi } from '@/api/dummyJsonApi';
import { openLibraryApi } from '@/api/openLibraryApi';
import { authReducer } from '@/features/auth/authSlice';
import { favouritesReducer } from '@/features/favourites/favouritesSlice';
import { pendingLinkReducer } from '@/features/sharing/pendingLinkSlice';
import { settingsReducer } from '@/features/settings/settingsSlice';

export const rootReducer = combineReducers({
    auth: authReducer,
    favourites: favouritesReducer,
    settings: settingsReducer,
    pendingLink: pendingLinkReducer,
    [dummyJsonApi.reducerPath]: dummyJsonApi.reducer,
    [openLibraryApi.reducerPath]: openLibraryApi.reducer,
});
