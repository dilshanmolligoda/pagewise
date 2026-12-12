/**
 * combineReducers: both API slices + auth, favourites, settings, pendingLink.
 *
 * Build on: Day 1
 */
import { combineReducers } from '@reduxjs/toolkit';

const appReducer = (state = { initialized: true }) => state;

export const rootReducer = combineReducers({
    app: appReducer,
});