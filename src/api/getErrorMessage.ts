/**
 * Turns an RTK Query error (FetchBaseQueryError | SerializedError) into a readable message.
 * 'FETCH_ERROR' -> ERROR_MESSAGES.network, 'TIMEOUT_ERROR' -> timeout,
 * a { message } body from DummyJSON -> that message, anything else -> generic.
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