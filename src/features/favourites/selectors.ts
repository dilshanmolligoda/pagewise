/**
 * selectFavourites, selectIsFavourite(workId) (createSelector).
 * 
 */
import { createSelector } from '@reduxjs/toolkit';

import { favouritesAdapter } from '@/features/favourites/favouritesSlice';
import type { RootState } from '@/store';

const favouritesSelectors = favouritesAdapter.getSelectors(
  (state: RootState) => state.favourites,
);

export const selectFavourites = favouritesSelectors.selectAll;

export const selectFavouriteIds = favouritesSelectors.selectIds;

export const selectIsFavourite = (workId: string) =>
  createSelector(
    (state: RootState) => state.favourites.entities[workId],
    (favourite) => Boolean(favourite),
  );
