/**
 * Feather icon inside a Pressable with at least 48x48 hit area and accessibilityLabel.
 *
 * Build on: Day 1
 */
import { Feather } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { iconSize, MIN_TOUCH_TARGET, radius } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

type FeatherIconName = ComponentProps<typeof Feather>['name'];

type IconButtonProps = {
    name: FeatherIconName;
    accessibilityLabel: string;
    onPress: () => void;
    color?: string;
    size?: number;
    disabled?: boolean;
    testID?: string;
    style?: StyleProp<ViewStyle>;
};

export function IconButton({
    name,
    accessibilityLabel,
    onPress,
    color,
    size = iconSize.lg,
    disabled = false,
    testID,
    style,
}: IconButtonProps) {
    const { colors } = useTheme();

    return (
        <Pressable
            testID={testID}
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel}
            accessibilityState={{ disabled }}
            disabled={disabled}
            onPress={onPress}
            style={({ pressed }) => [
                styles.button,
                pressed && !disabled && styles.pressed,
                disabled && styles.disabled,
                style,
            ]}
        >
            <Feather name={name} size={size} color={color ?? colors.textPrimary} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        minWidth: MIN_TOUCH_TARGET,
        minHeight: MIN_TOUCH_TARGET,
        borderRadius: radius.pill,
        alignItems: 'center',
        justifyContent: 'center',
    },
    pressed: {
        opacity: 0.7,
    },
    disabled: {
        opacity: 0.4,
    },
});
