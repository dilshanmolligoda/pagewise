/**
 * createNativeStackNavigator<FavouritesStackParamList>(): Favourites -> BookDetails.
 * 
 */
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { BookDetailsScreen } from '@/features/books/screens/BookDetailsScreen';
import { FavouritesScreen } from '@/features/favourites/screens/FavouritesScreen';
import { ROUTES } from '@/navigation/routes';
import type { FavouritesStackParamList } from '@/navigation/types';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

export function FavouritesStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name={ROUTES.FAVOURITES}
                component={FavouritesScreen}
                options={{ title: 'Favourites' }}
            />
            <Stack.Screen
                name={ROUTES.BOOK_DETAILS}
                component={BookDetailsScreen}
                options={{ title: 'Book Details' }}
            />
        </Stack.Navigator>
    );
}