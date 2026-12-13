/**
 * buildBookLink(workId) -> 'pagewise://book/OL45804W'
 * parseBookLink(url) -> workId | null (uses WORK_ID_PATTERN)
 * isValidWorkId(id) -> boolean
 * Pure functions: unit tested in __tests__/deepLinks.test.ts.
 * 
 */
import { DEEP_LINK_PREFIX, WORK_ID_PATTERN } from '@/config/constants';

export function isValidWorkId(workId: string): boolean {
    return WORK_ID_PATTERN.test(workId);
}

export function buildBookLink(workId: string): string {
    return `${DEEP_LINK_PREFIX}book/${workId}`;
}

export function parseBookLink(url: string): string | null {
    try {
        const normalized = url.trim();
        const prefix = `${DEEP_LINK_PREFIX}book/`;
        if (!normalized.startsWith(prefix)) {
            return null;
        }
        const workId = normalized.slice(prefix.length).split(/[/?#]/)[0] ?? '';
        return isValidWorkId(workId) ? workId : null;
    } catch {
        return null;
    }
}
