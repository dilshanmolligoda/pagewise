/**
 * createNativeStackNavigator<AuthStackParamList>(): Login, Register.
 * 
 */
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LoginScreen } from '@/features/auth/screens/LoginScreen';
import { RegisterScreen } from '@/features/auth/screens/RegisterScreen';
import { ROUTES } from '@/navigation/routes';
import type { AuthStackParamList } from '@/navigation/types';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name={ROUTES.LOGIN} component={LoginScreen} options={{ title: 'Sign in' }} />
            <Stack.Screen
                name={ROUTES.REGISTER}
                component={RegisterScreen}
                options={{ title: 'Register' }}
            />
        </Stack.Navigator>
    );
}
