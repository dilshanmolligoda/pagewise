/**
 * openLibraryApi.injectEndpoints:
 *   getTrendingBooks: GET /trending/daily.json?limit=PAGE_SIZE
 *   searchBooks: GET /search.json?q=...&fields=key,title,author_name,cover_i,first_publish_year&limit=PAGE_SIZE
 *   getBookById: GET /works/{workId}.json
 * Use transformResponse with the mappers so screens only see Book objects.
 * 
 */
import { openLibraryApi } from '@/api/openLibraryApi';
import { PAGE_SIZE } from '@/config/constants';
import { toBook, toBookDetails } from '@/features/books/mappers';
import type {
    Book,
    BookDetails,
    SearchResponse,
    TrendingResponse,
    WorkResponse,
} from '@/features/books/types';

export const booksApi = openLibraryApi.injectEndpoints({
    endpoints: (build) => ({
        getTrendingBooks: build.query<Book[], void>({
            query: () => `/trending/daily.json?limit=${PAGE_SIZE}`,
            transformResponse: (response: TrendingResponse) => (response.works ?? []).map(toBook),
        }),
        searchBooks: build.query<Book[], string>({
            query: (q) =>
                `/search.json?q=${encodeURIComponent(q)}&fields=key,title,author_name,cover_i,first_publish_year&limit=${PAGE_SIZE}`,
            transformResponse: (response: SearchResponse) => (response.docs ?? []).map(toBook),
        }),
        getBookById: build.query<BookDetails, string>({
            query: (workId) => `/works/${workId}.json`,
            transformResponse: (response: WorkResponse, _meta, workId) => toBookDetails(response, workId),
        }),
    }),
});

export const {
    useGetTrendingBooksQuery,
    useSearchBooksQuery,
    useGetBookByIdQuery,
} = booksApi;
