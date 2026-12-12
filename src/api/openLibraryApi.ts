/**
 * RTK Query API slice for Open Library (base URL OPEN_LIBRARY_BASE_URL).
 * createApi + fetchBaseQuery with timeout API_TIMEOUT_MS; prepareHeaders sets User-Agent.
 * endpoints: () => ({}): the books feature injects its endpoints (injectEndpoints).
 * reducerPath: 'openLibraryApi'.
 * 
 */
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { API_TIMEOUT_MS, OPEN_LIBRARY_BASE_URL, OPEN_LIBRARY_USER_AGENT } from '@/config/env';

export const openLibraryApi = createApi({
    reducerPath: 'openLibraryApi',
    baseQuery: fetchBaseQuery({
        baseUrl: OPEN_LIBRARY_BASE_URL,
        timeout: API_TIMEOUT_MS,
        prepareHeaders: (headers) => {
            headers.set('User-Agent', OPEN_LIBRARY_USER_AGENT);
            return headers;
        },
    }),
    endpoints: () => ({}),
});
