/**
 * NavigationContainer (theme from ThemeProvider, linking from ./linking) + RootStack.
 * While restoring the session: show a splash/loading screen.
 * Signed in -> Main (MainTabs). Signed out -> Auth (AuthStack). Conditional screens, not navigate().
 *
 * 
 */
import { NavigationContainer } from '@react-navigation/native';

import { MainTabs } from '@/navigation/MainTabs';
import { useTheme } from '@/theme/useTheme';

export function RootNavigator() {
    const { navigationTheme } = useTheme();

    return (
        <NavigationContainer theme={navigationTheme}>
            <MainTabs />
        </NavigationContainer>
    );
}
