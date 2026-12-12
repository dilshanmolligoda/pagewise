/**
 * SafeAreaView + themed background + optional padding. Every screen uses it.
 *
 * Build on: Day 1
 */
import type { ReactNode } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

type ScreenProps = {
    children: ReactNode;
    padded?: boolean;
    edges?: Edge[];
    style?: StyleProp<ViewStyle>;
};

export function Screen({
    children,
    padded = true,
    edges = ['top', 'bottom', 'left', 'right'],
    style,
}: ScreenProps) {
    const { colors } = useTheme();

    return (
        <SafeAreaView
            edges={edges}
            style={[
                styles.base,
                { backgroundColor: colors.background },
                padded && styles.padded,
                style,
            ]}
        >
            {children}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    base: {
        flex: 1,
    },
    padded: {
        padding: spacing.lg,
    },
});
