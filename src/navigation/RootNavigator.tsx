/**
 * NavigationContainer (theme from ThemeProvider, linking from ./linking) + RootStack.
 * While restoring the session: show a splash/loading screen.
 * Signed in -> Main (MainTabs). Signed out -> Auth (AuthStack). Conditional screens, not navigate().
 *
 * 
 */
import {
    createNavigationContainerRef,
    NavigationContainer,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { clearPendingLink } from '@/features/sharing/pendingLinkSlice';
import { AuthStack } from '@/navigation/AuthStack';
import { linking } from '@/navigation/linking';
import { MainTabs } from '@/navigation/MainTabs';
import { ROUTES } from '@/navigation/routes';
import type { RootStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useTheme } from '@/theme/useTheme';

const Stack = createNativeStackNavigator<RootStackParamList>();
export const navigationRef = createNavigationContainerRef<RootStackParamList>();

function PendingDeepLinkHandler() {
    const dispatch = useAppDispatch();
    const token = useAppSelector((state) => state.auth.token);
    const pendingWorkId = useAppSelector((state) => state.pendingLink.workId);

    useEffect(() => {
        if (!token || !pendingWorkId || !navigationRef.isReady()) {
            return;
        }

        navigationRef.navigate(ROUTES.MAIN, {
            screen: ROUTES.HOME_TAB,
            params: {
                screen: ROUTES.BOOK_DETAILS,
                params: { workId: pendingWorkId },
            },
        });
        dispatch(clearPendingLink());
    }, [token, pendingWorkId, dispatch]);

    return null;
}

export function RootNavigator() {
    const { colors, navigationTheme } = useTheme();
    const { token, restoring } = useAppSelector((state) => state.auth);

    if (restoring) {
        return (
            <View
                style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: colors.background,
                }}
            >
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <NavigationContainer ref={navigationRef} theme={navigationTheme} linking={linking}>
            <PendingDeepLinkHandler />
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {token ? (
                    <Stack.Screen name={ROUTES.MAIN} component={MainTabs} />
                ) : (
                    <Stack.Screen name={ROUTES.AUTH} component={AuthStack} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}