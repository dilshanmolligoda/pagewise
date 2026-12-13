/**
 * Landing screen for signed-out users: brand + Login / Register entry points.
 */
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Screen } from '@/components/Screen';
import { APP_NAME } from '@/config/constants';
import { ROUTES } from '@/navigation/routes';
import type { AuthScreenProps } from '@/navigation/types';
import { spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

export function WelcomeScreen({ navigation }: AuthScreenProps<typeof ROUTES.WELCOME>) {
  const { colors } = useTheme();

  return (
    <Screen>
      <View style={styles.content}>
        <Text style={[typography.display, { color: colors.textPrimary }]}>{APP_NAME}</Text>
        <Text
          style={[
            typography.body,
            {
              color: colors.textSecondary,
              marginTop: spacing.sm,
              marginBottom: spacing.xxl,
              textAlign: 'center',
            },
          ]}
        >
          Discover books from Open Library and build your reading list.
        </Text>

        <AppButton
          testID="welcome-login"
          label="Sign in"
          onPress={() => navigation.navigate(ROUTES.LOGIN)}
          style={styles.button}
        />
        <AppButton
          testID="welcome-register"
          label="Register"
          variant="secondary"
          onPress={() => navigation.navigate(ROUTES.REGISTER)}
          style={styles.button}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    alignSelf: 'stretch',
    marginBottom: spacing.md,
  },
});
