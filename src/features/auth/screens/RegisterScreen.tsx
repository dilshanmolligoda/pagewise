/**
 * react-hook-form + zodResolver(registerSchema). On success: navigate to Login
 * with { registeredUsername } and a note that DummyJSON only simulates sign-up
 * 
 */
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getErrorMessage } from '@/api/getErrorMessage';
import { AppButton } from '@/components/AppButton';
import { AppTextInput } from '@/components/AppTextInput';
import { Screen } from '@/components/Screen';
import { useRegisterMutation } from '@/features/auth/api/authApi';
import { registerSchema, type RegisterFormValues } from '@/features/auth/validation';
import { ROUTES } from '@/navigation/routes';
import type { AuthScreenProps } from '@/navigation/types';
import { spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

export function RegisterScreen({ navigation }: AuthScreenProps<typeof ROUTES.REGISTER>) {
    const { colors } = useTheme();
    const [register, { isLoading, error }] = useRegisterMutation();

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            username: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
    });

    const onSubmit = async (values: RegisterFormValues) => {
        const { confirmPassword: _confirmPassword, ...payload } = values;
        try {
            await register(payload).unwrap();
            navigation.navigate(ROUTES.LOGIN, { registeredUsername: values.username });
        } catch {
            // error rendered from mutation state
        }
    };

    return (
        <Screen>
            <Text style={[typography.display, { color: colors.textPrimary }]}>Create account</Text>
            <Text style={[typography.body, { color: colors.textSecondary, marginBottom: spacing.lg }]}>
                DummyJSON only simulates registration — you still sign in with a public test user.
            </Text>

            {(
                [
                    ['firstName', 'First name'],
                    ['lastName', 'Last name'],
                    ['username', 'Username'],
                    ['email', 'Email'],
                    ['password', 'Password'],
                    ['confirmPassword', 'Confirm password'],
                ] as const
            ).map(([name, label]) => (
                <Controller
                    key={name}
                    control={control}
                    name={name}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <AppTextInput
                            label={label}
                            autoCapitalize={name === 'email' || name === 'username' ? 'none' : 'words'}
                            secureTextEntry={name === 'password' || name === 'confirmPassword'}
                            keyboardType={name === 'email' ? 'email-address' : 'default'}
                            value={value}
                            onBlur={onBlur}
                            onChangeText={onChange}
                            error={errors[name]?.message}
                        />
                    )}
                />
            ))}

            {error ? (
                <Text style={[typography.caption, { color: colors.danger, marginBottom: spacing.md }]}>
                    {getErrorMessage(error)}
                </Text>
            ) : null}

            <AppButton label="Register" loading={isLoading} onPress={handleSubmit(onSubmit)} />

            <View style={styles.footer}>
                <Text style={[typography.body, { color: colors.textSecondary }]}>Have an account?</Text>
                <Pressable
                    accessibilityRole="button"
                    onPress={() => navigation.navigate(ROUTES.LOGIN)}
                    style={styles.linkHit}
                >
                    <Text style={[typography.subtitle, { color: colors.primary }]}>Sign in</Text>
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
