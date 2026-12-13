/**
 * State: { byId: Record<workId, FavouriteBook>, ids: string[] } (or createEntityAdapter).
 * FavouriteBook = small snapshot (workId, title, authors, coverUrl) so the tab works without refetching.
 * Actions: toggleFavourite(book), removeFavourite(workId).
 *
 */
import { createEntityAdapter, createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type FavouriteBook = {
  workId: string;
  title: string;
  authors: string;
  coverUrl: string | null;
};

export const favouritesAdapter = createEntityAdapter<FavouriteBook, string>({
  selectId: (book) => book.workId,
});

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: favouritesAdapter.getInitialState(),
  reducers: {
    toggleFavourite(state, action: PayloadAction<FavouriteBook>) {
      const { workId } = action.payload;
      if (state.entities[workId]) {
        favouritesAdapter.removeOne(state, workId);
      } else {
        favouritesAdapter.addOne(state, action.payload);
      }
    },
    removeFavourite(state, action: PayloadAction<string>) {
      favouritesAdapter.removeOne(state, action.payload);
    },
  },
});

export const { toggleFavourite, removeFavourite } = favouritesSlice.actions;
export const favouritesReducer = favouritesSlice.reducer;
