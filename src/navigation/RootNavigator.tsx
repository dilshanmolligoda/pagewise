/**
 * NavigationContainer (theme from ThemeProvider, linking from ./linking) + RootStack.
 * While restoring the session: show a splash/loading screen.
 * Signed in -> Main (MainTabs). Signed out -> Auth (AuthStack). Conditional screens, not navigate().
 *
 * 
 */
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';

import { AuthStack } from '@/navigation/AuthStack';
import { MainTabs } from '@/navigation/MainTabs';
import { ROUTES } from '@/navigation/routes';
import type { RootStackParamList } from '@/navigation/types';
import { useAppSelector } from '@/store/hooks';
import { useTheme } from '@/theme/useTheme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
    const { colors, navigationTheme } = useTheme();
    const { token, restoring } = useAppSelector((state) => state.auth);

    if (restoring) {
        return (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <NavigationContainer theme={navigationTheme}>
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