/**
 * createNativeStackNavigator<HomeStackParamList>(): Home -> BookDetails.
 * 
 */
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Screen } from '@/components/Screen';
import { ROUTES } from '@/navigation/routes';
import type { HomeStackParamList, HomeStackScreenProps } from '@/navigation/types';
import { spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

const Stack = createNativeStackNavigator<HomeStackParamList>();

function HomePlaceholder({ navigation }: HomeStackScreenProps<typeof ROUTES.HOME>) {
    const { colors } = useTheme();
    return (
        <Screen>
            <Text style={[typography.title, { color: colors.textPrimary, marginBottom: spacing.md }]}>
                Home
            </Text>
            <AppButton
                label="Open Sample Book Details"
                onPress={() => navigation.navigate(ROUTES.BOOK_DETAILS, { workId: 'OL45804W' })}
            />
        </Screen>
    );
}

function BookDetailsPlaceholder({ route }: HomeStackScreenProps<typeof ROUTES.BOOK_DETAILS>) {
    const { colors } = useTheme();
    return (
        <Screen>
            <Text style={[typography.title, { color: colors.textPrimary }]}>Book Details</Text>
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm }]}>
                workId: {route.params.workId}
            </Text>
        </Screen>
    );
}

export function HomeStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name={ROUTES.HOME} component={HomePlaceholder} options={{ title: 'Discover' }} />
            <Stack.Screen
                name={ROUTES.BOOK_DETAILS}
                component={BookDetailsPlaceholder}
                options={{ title: 'Book Details' }}
            />
        </Stack.Navigator>
    );
}
