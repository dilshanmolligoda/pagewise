/**
 * openLibraryApi.injectEndpoints:
 *   getTrendingBooks: GET /trending/daily.json?limit=PAGE_SIZE
 *   searchBooks: GET /search.json?q=...&fields=key,title,author_name,cover_i,first_publish_year&limit=PAGE_SIZE
 *   getBookById: GET /works/{workId}.json
 * Use transformResponse with the mappers so screens only see Book objects.
 *
 * Build on: Day 3
 */
export {};
