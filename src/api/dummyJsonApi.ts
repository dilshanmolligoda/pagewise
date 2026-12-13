/**
 * RTK Query API slice for DummyJSON (auth). reducerPath: 'dummyJsonApi'.
 * prepareHeaders reads the token from state.auth and sets 'Authorization: Bearer <token>'.
 * endpoints: () => ({}): the auth feature injects login / register / me.
 * Two API slices because there are two base URLs (one slice per base URL).
 * 
 */
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { DUMMYJSON_BASE_URL } from '@/config/env';

type AuthStateSlice = {
    auth: { token: string | null };
};

export const dummyJsonApi = createApi({
    reducerPath: 'dummyJsonApi',
    baseQuery: fetchBaseQuery({
        baseUrl: DUMMYJSON_BASE_URL,
        prepareHeaders: (headers, { getState }) => {
            const token = (getState() as AuthStateSlice).auth.token;
            if (token) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            headers.set('Content-Type', 'application/json');
            return headers;
        },
    }),
    endpoints: () => ({}),
});