/**
 * Feather icon + title + hint. Used by Home (no results) and Favourites (nothing saved).
 * 
 */
import { Feather } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { iconSize, spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

type EmptyStateProps = {
    title: string;
    hint?: string;
    icon?: ComponentProps<typeof Feather>['name'];
};

export function EmptyState({ title, hint, icon = 'inbox' }: EmptyStateProps) {
    const { colors } = useTheme();

    return (
        <View style={styles.container}>
            <Feather name={icon} size={iconSize.lg * 1.5} color={colors.textSecondary} />
            <Text style={[typography.subtitle, { color: colors.textPrimary, marginTop: spacing.md }]}>
                {title}
            </Text>
            {hint ? (
                <Text
                    style={[
                        typography.body,
                        { color: colors.textSecondary, textAlign: 'center', marginTop: spacing.sm },
                    ]}
                >
                    {hint}
                </Text>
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