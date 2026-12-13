/**
 * User avatar + full name, dark mode switch (bonus), Logout button.
 * 
 */
import { Image } from 'expo-image';
import { StyleSheet, Switch, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Screen } from '@/components/Screen';
import { logout } from '@/features/auth/authThunks';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { MIN_TOUCH_TARGET, radius, spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

export function ProfileScreen() {
    const { colors, mode, setPreference } = useTheme();
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.auth.user);
    const isDark = mode === 'dark';

    return (
        <Screen>
            <View style={styles.header}>
                {user?.image ? (
                    <Image source={{ uri: user.image }} style={styles.avatar} contentFit="cover" />
                ) : (
                    <View style={[styles.avatar, { backgroundColor: colors.surfaceAlt }]} />
                )}
                <Text style={[typography.title, { color: colors.textPrimary, marginTop: spacing.md }]}>
                    {user ? `${user.firstName} ${user.lastName}` : 'Profile'}
                </Text>
                {user ? (
                    <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.xs }]}>
                        @{user.username}
                    </Text>
                ) : null}
            </View>

            <View
                style={[
                    styles.row,
                    {
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                    },
                ]}
            >
                <View style={styles.rowText}>
                    <Text style={[typography.subtitle, { color: colors.textPrimary }]}>Dark mode</Text>
                    <Text style={[typography.caption, { color: colors.textSecondary }]}>
                        Remembers your choice after restart
                    </Text>
                </View>
                <Switch
                    accessibilityLabel="Toggle dark mode"
                    value={isDark}
                    onValueChange={(enabled) => {
                        setPreference(enabled ? 'dark' : 'light');
                    }}
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor={colors.surface}
                />
            </View>

            <AppButton
                label="Log out"
                variant="secondary"
                style={{ marginTop: spacing.xl }}
                onPress={() => {
                    void dispatch(logout());
                }}
            />
        </Screen>
    );
}

const styles = StyleSheet.create({
    header: {
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    avatar: {
        width: 88,
        height: 88,
        borderRadius: radius.pill,
    },
    row: {
        minHeight: MIN_TOUCH_TARGET,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: spacing.md,
        padding: spacing.md,
        borderWidth: 1,
        borderRadius: radius.md,
    },
    rowText: {
        flex: 1,
        gap: spacing.xs,
    },
});
