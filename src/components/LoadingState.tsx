/**
 * Centered ActivityIndicator + optional message.
 * 
 */
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

type LoadingStateProps = {
    message?: string;
};

export function LoadingState({ message = 'Loading…' }: LoadingStateProps) {
    const { colors } = useTheme();

    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.md }]}>
                {message}
            </Text>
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