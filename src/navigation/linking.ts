/**
 * LinkingOptions<RootStackParamList> for the twist.
 * prefixes: [DEEP_LINK_PREFIX, Linking.createURL('/')] (expo-linking).
 * config: Main -> HomeTab -> BookDetails: 'book/:workId'.
 * Signed out? The Main screens are not mounted, so the link would be lost.
 * Store it with pendingLinkSlice and open it after login succeeds.
 */
import type { LinkingOptions } from '@react-navigation/native';
import * as ExpoLinking from 'expo-linking';

import { DEEP_LINK_PREFIX } from '@/config/constants';
import { parseBookLink } from '@/features/sharing/deepLinks';
import { setPendingWorkId } from '@/features/sharing/pendingLinkSlice';
import { ROUTES } from '@/navigation/routes';
import type { RootStackParamList } from '@/navigation/types';
import { store } from '@/store';

function captureOrForwardUrl(url: string | null): string | null {
    if (!url) {
        return null;
    }

    const workId = parseBookLink(url);
    const isSignedIn = Boolean(store.getState().auth.token);

    if (workId && !isSignedIn) {
        store.dispatch(setPendingWorkId(workId));
        return null;
    }

    return url;
}

export const linking: LinkingOptions<RootStackParamList> = {
    prefixes: [DEEP_LINK_PREFIX, ExpoLinking.createURL('/')],
    config: {
        screens: {
            [ROUTES.MAIN]: {
                screens: {
                    [ROUTES.HOME_TAB]: {
                        path: '',
                        screens: {
                            [ROUTES.HOME]: '',
                            [ROUTES.BOOK_DETAILS]: 'book/:workId',
                        },
                    },
                    [ROUTES.FAVOURITES_TAB]: {
                        screens: {
                            [ROUTES.FAVOURITES]: 'favourites',
                            [ROUTES.BOOK_DETAILS]: 'favourites/book/:workId',
                        },
                    },
                    [ROUTES.PROFILE_TAB]: 'profile',
                },
            },
            [ROUTES.AUTH]: {
                screens: {
                    [ROUTES.LOGIN]: 'login',
                    [ROUTES.REGISTER]: 'register',
                },
            },
        },
    },
    async getInitialURL() {
        const url = await ExpoLinking.getInitialURL();
        return captureOrForwardUrl(url);
    },
    subscribe(listener) {
        const subscription = ExpoLinking.addEventListener('url', ({ url }) => {
            const nextUrl = captureOrForwardUrl(url);
            if (nextUrl) {
                listener(nextUrl);
            }
        });
        return () => subscription.remove();
    },
};
