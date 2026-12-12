/**
 * dummyJsonApi.injectEndpoints:
 *   login: POST /auth/login { username, password, expiresInMins }
 *   register: POST /users/add (simulated: DummyJSON does not really save the user)
 *   me: GET /auth/me (Bearer token)
 * 
 */
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';

import { ERROR_MESSAGES } from '@/config/constants';

type ApiError = FetchBaseQueryError | SerializedError | undefined;

export function getErrorMessage(error: ApiError): string {
    if (!error) {
        return ERROR_MESSAGES.generic;
    }

    if ('status' in error) {
        if (error.status === 'FETCH_ERROR') {
            return ERROR_MESSAGES.network;
        }
        if (error.status === 'TIMEOUT_ERROR') {
            return ERROR_MESSAGES.timeout;
        }
        if (typeof error.data === 'object' && error.data && 'message' in error.data) {
            return String((error.data as { message: unknown }).message);
        }
    }

    if ('message' in error && error.message) {
        return error.message;
    }

    return ERROR_MESSAGES.generic;
}