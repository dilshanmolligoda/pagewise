/**
 * State: { byId: Record<workId, FavouriteBook>, ids: string[] } (or createEntityAdapter).
 * FavouriteBook = small snapshot (workId, title, authors, coverUrl) so the tab works without refetching.
 * Actions: toggleFavourite(book), removeFavourite(workId).
 *
 * Build on: Day 4
 */
export {};
