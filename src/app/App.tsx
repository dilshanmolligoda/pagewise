import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import { APP_NAME } from '@/config/constants';
import { lightColors, spacing, typography } from '@/theme/tokens';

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
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{APP_NAME}</Text>
      <Text style={styles.body}>Starter pack is set up. Next: theme provider and navigation.</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    backgroundColor: lightColors.background,
  },
  title: {
    ...typography.display,
    color: lightColors.textPrimary,
    marginBottom: spacing.sm,
  },
  body: {
    ...typography.body,
    color: lightColors.textSecondary,
    textAlign: 'center',
  },
});
