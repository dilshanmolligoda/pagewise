/**
 * Temporary entry screen: proves the @/ alias, theme tokens and the build all work.
 *
 * Build on: Day 1. Replace the body with the provider tree:
 *   <Provider store={store}>
 *     <SafeAreaProvider>
 *       <ThemeProvider>
 *         <RootNavigator />
 *       </ThemeProvider>
 *     </SafeAreaProvider>
 *   </Provider>
 */
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';

import { restoreSession } from '@/features/auth/authThunks';
import { RootNavigator } from '@/navigation/RootNavigator';
import { store } from '@/store';
import { useAppDispatch } from '@/store/hooks';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { useTheme } from '@/theme/useTheme';

function AppContent() {
  const { mode } = useTheme();
  const dispatch = useAppDispatch();

  useEffect(() => {
    void dispatch(restoreSession());
  }, [dispatch]);

  return (
    <>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <RootNavigator />
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </SafeAreaProvider>
    </Provider>
  );
}