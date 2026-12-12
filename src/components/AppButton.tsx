/**
 * Primary / secondary / ghost variants, loading spinner, disabled state.
 * minHeight: MIN_TOUCH_TARGET, accessibilityRole='button'.
 *
 * Build on: Day 1
 */
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    type StyleProp,
    type ViewStyle,
} from 'react-native';

import { MIN_TOUCH_TARGET, radius, spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type AppButtonProps = {
    label: string;
    onPress: () => void;
    variant?: ButtonVariant;
    loading?: boolean;
    disabled?: boolean;
    testID?: string;
    style?: StyleProp<ViewStyle>;
};

export function AppButton({
    label,
    onPress,
    variant = 'primary',
    loading = false,
    disabled = false,
    testID,
    style,
}: AppButtonProps) {
    const { colors } = useTheme();
    const isDisabled = disabled || loading;

    const backgroundColor =
        variant === 'primary'
            ? colors.primary
            : variant === 'secondary'
                ? colors.surfaceAlt
                : 'transparent';

    const textColor = variant === 'primary' ? colors.onPrimary : colors.textPrimary;

    return (
        <Pressable
            testID={testID}
            accessibilityRole="button"
            accessibilityState={{ disabled: isDisabled, busy: loading }}
            disabled={isDisabled}
            onPress={onPress}
            style={({ pressed }) => [
                styles.button,
                { backgroundColor },
                variant === 'secondary' && { borderWidth: 1, borderColor: colors.border },
                pressed && !isDisabled && styles.pressed,
                isDisabled && styles.disabled,
                style,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={textColor} />
            ) : (
                <Text style={[styles.label, { color: textColor }]}>{label}</Text>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        minHeight: MIN_TOUCH_TARGET,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
        borderRadius: radius.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        ...typography.button,
    },
    pressed: {
        opacity: 0.8,
    },
    disabled: {
        opacity: 0.5,
    },
});
