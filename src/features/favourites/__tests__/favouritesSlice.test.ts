import {
  favouritesReducer,
  removeFavourite,
  toggleFavourite,
  type FavouriteBook,
} from '@/features/favourites/favouritesSlice';

const bookA: FavouriteBook = {
  workId: 'OL45804W',
  title: 'Pride and Prejudice',
  authors: 'Jane Austen',
  coverUrl: null,
};

const bookB: FavouriteBook = {
  workId: 'OL2010879W',
  title: 'Rich Dad, Poor Dad',
  authors: 'Robert T. Kiyosaki',
  coverUrl: null,
};

describe('favouritesSlice reducer', () => {
  it('adds a book that is not saved yet', () => {
    const state = favouritesReducer(undefined, toggleFavourite(bookA));
    expect(state.ids).toEqual(['OL45804W']);
    expect(state.entities.OL45804W?.title).toBe('Pride and Prejudice');
  });

  it('removes a book when toggled again', () => {
    const added = favouritesReducer(undefined, toggleFavourite(bookA));
    const removed = favouritesReducer(added, toggleFavourite(bookA));
    expect(removed.ids).toEqual([]);
    expect(removed.entities.OL45804W).toBeUndefined();
  });

  it('removeFavourite removes only that book', () => {
    const withA = favouritesReducer(undefined, toggleFavourite(bookA));
    const withBoth = favouritesReducer(withA, toggleFavourite(bookB));
    const afterRemove = favouritesReducer(withBoth, removeFavourite('OL45804W'));
    expect(afterRemove.ids).toEqual(['OL2010879W']);
    expect(afterRemove.entities.OL45804W).toBeUndefined();
  });
});