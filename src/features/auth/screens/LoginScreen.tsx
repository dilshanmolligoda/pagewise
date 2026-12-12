/**
 * react-hook-form + zodResolver(loginSchema). Shows field errors and the API error.
 * Prefills username from route.params?.registeredUsername. Link to Register.
 * Test user: emilys / emilyspass.
 * 
 */
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { AppTextInput } from '@/components/AppTextInput';
import { Screen } from '@/components/Screen';
import { clearAuthError } from '@/features/auth/authSlice';
import { login } from '@/features/auth/authThunks';
import { loginSchema, type LoginFormValues } from '@/features/auth/validation';
import { ROUTES } from '@/navigation/routes';
import type { AuthScreenProps } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

export function LoginScreen({ navigation, route }: AuthScreenProps<typeof ROUTES.LOGIN>) {
    const { colors } = useTheme();
    const dispatch = useAppDispatch();
    const { status, error } = useAppSelector((state) => state.auth);

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            username: route.params?.registeredUsername ?? '',
            password: '',
        },
    });

    const onSubmit = (values: LoginFormValues) => {
        dispatch(clearAuthError());
        void dispatch(login(values));
    };

    return (
        <Screen>
            <Text style={[typography.display, { color: colors.textPrimary }]}>Welcome back</Text>
            <Text style={[typography.body, { color: colors.textSecondary, marginBottom: spacing.lg }]}>
                Sign in to continue to Pagewise
            </Text>

            {route.params?.registeredUsername ? (
                <Text style={[typography.caption, { color: colors.success, marginBottom: spacing.md }]}>
                    Account created (simulated). Sign in with a DummyJSON user such as emilys / emilyspass.
                </Text>
            ) : null}

            <Controller
                control={control}
                name="username"
                render={({ field: { onChange, onBlur, value } }) => (
                    <AppTextInput
                        testID="login-username"
                        label="Username"
                        autoCapitalize="none"
                        autoCorrect={false}
                        value={value}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        error={errors.username?.message}
                    />
                )}
            />

            <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                    <AppTextInput
                        testID="login-password"
                        label="Password"
                        secureTextEntry
                        value={value}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        error={errors.password?.message}
                    />
                )}
            />

            {error ? (
                <Text style={[typography.caption, { color: colors.danger, marginBottom: spacing.md }]}>
                    {error}
                </Text>
            ) : null}

            <AppButton
                testID="login-submit"
                label="Sign in"
                loading={status === 'loading'}
                onPress={handleSubmit(onSubmit)}
            />

            <View style={styles.footer}>
                <Text style={[typography.body, { color: colors.textSecondary }]}>No account?</Text>
                <Pressable
                    accessibilityRole="button"
                    onPress={() => navigation.navigate(ROUTES.REGISTER)}
                    style={styles.linkHit}
                >
                    <Text style={[typography.subtitle, { color: colors.primary }]}>Register</Text>
                </Pressable>
            </View>
        </Screen>
    );
}

const styles = StyleSheet.create({
    footer: {
        marginTop: spacing.lg,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    linkHit: {
        minHeight: 48,
        justifyContent: 'center',
    },
});
