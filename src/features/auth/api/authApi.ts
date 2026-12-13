/**
 * dummyJsonApi.injectEndpoints:
 *   login: POST /auth/login { username, password, expiresInMins }
 *   register: POST /users/add (simulated: DummyJSON does not really save the user)
 *   me: GET /auth/me (Bearer token)
 * 
 */
import { dummyJsonApi } from '@/api/dummyJsonApi';
import type { AuthUser, LoginRequest, LoginResponse, RegisterRequest } from '@/features/auth/types';

export const authApi = dummyJsonApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body: { ...body, expiresInMins: body.expiresInMins ?? 60 },
      }),
    }),
    register: build.mutation<AuthUser, RegisterRequest>({
      query: (body) => ({
        url: '/users/add',
        method: 'POST',
        body,
      }),
    }),
    me: build.query<AuthUser, void>({
      query: () => '/auth/me',
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation, useMeQuery, useLazyMeQuery } = authApi;
