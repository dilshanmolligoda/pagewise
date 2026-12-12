/**
 * createNativeStackNavigator<FavouritesStackParamList>(): Favourites -> BookDetails.
 * 
 */
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';

import { Screen } from '@/components/Screen';
import { ROUTES } from '@/navigation/routes';
import type { FavouritesStackParamList, FavouritesStackScreenProps } from '@/navigation/types';
import { spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

function FavouritesPlaceholder() {
    const { colors } = useTheme();
    return (
        <Screen>
            <Text style={[typography.title, { color: colors.textPrimary }]}>Favourites</Text>
        </Screen>
    );
}

function BookDetailsPlaceholder({
    route,
}: FavouritesStackScreenProps<typeof ROUTES.BOOK_DETAILS>) {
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

export function FavouritesStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name={ROUTES.FAVOURITES}
                component={FavouritesPlaceholder}
                options={{ title: 'Favourites' }}
            />
            <Stack.Screen
                name={ROUTES.BOOK_DETAILS}
                component={BookDetailsPlaceholder}
                options={{ title: 'Book Details' }}
            />
        </Stack.Navigator>
    );
}