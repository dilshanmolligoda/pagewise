/**
 * Feather 'alert-circle', message, and a Retry button (onRetry prop -> refetch).
 * 
 */
import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { iconSize, spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

type ErrorStateProps = {
    message: string;
    onRetry?: () => void;
};

export function ErrorState({ message, onRetry }: ErrorStateProps) {
    const { colors } = useTheme();

    return (
        <View style={styles.container}>
            <Feather name="alert-circle" size={iconSize.lg * 1.5} color={colors.danger} />
            <Text style={[typography.subtitle, { color: colors.textPrimary, marginTop: spacing.md }]}>
                Something went wrong
            </Text>
            <Text
                style={[
                    typography.body,
                    { color: colors.textSecondary, textAlign: 'center', marginTop: spacing.sm },
                ]}
            >
                {message}
            </Text>
            {onRetry ? (
                <AppButton label="Retry" onPress={onRetry} style={{ marginTop: spacing.lg }} />
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.lg,
    },
});
