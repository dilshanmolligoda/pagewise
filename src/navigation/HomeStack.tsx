/**
 * createNativeStackNavigator<HomeStackParamList>(): Home -> BookDetails.
 *
 * Build on: Day 1 / Day 3
 */
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { BookDetailsScreen } from '@/features/books/screens/BookDetailsScreen';
import { HomeScreen } from '@/features/books/screens/HomeScreen';
import { ROUTES } from '@/navigation/routes';
import type { HomeStackParamList } from '@/navigation/types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name={ROUTES.HOME} component={HomeScreen} options={{ title: 'Discover' }} />
      <Stack.Screen
        name={ROUTES.BOOK_DETAILS}
        component={BookDetailsScreen}
        options={{ title: 'Book Details' }}
      />
    </Stack.Navigator>
  );
}
