/**
 * List of saved books, remove button, EmptyState when the list is empty, tap -> BookDetails.
 * 
 */
import { FlatList, StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
import { BookCard } from '@/features/books/components/BookCard';
import { FavouriteButton } from '@/features/favourites/components/FavouriteButton';
import { selectFavourites } from '@/features/favourites/selectors';
import { ROUTES } from '@/navigation/routes';
import type { FavouritesStackScreenProps } from '@/navigation/types';
import { useAppSelector } from '@/store/hooks';
import { spacing } from '@/theme/tokens';

export function FavouritesScreen({
    navigation,
}: FavouritesStackScreenProps<typeof ROUTES.FAVOURITES>) {
    const favourites = useAppSelector(selectFavourites);

    if (!favourites.length) {
        return (
            <Screen padded={false}>
                <EmptyState
                    icon="heart"
                    title="No favourites yet"
                    hint="Tap the heart on a book to save it here."
                />
            </Screen>
        );
    }

    return (
        <Screen padded={false} edges={['left', 'right', 'bottom']}>
            <FlatList
                data={favourites}
                keyExtractor={(item) => item.workId}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <View style={styles.row}>
                        <View style={styles.card}>
                            <BookCard
                                book={{ ...item, year: null }}
                                onPress={() =>
                                    navigation.navigate(ROUTES.BOOK_DETAILS, { workId: item.workId })
                                }
                            />
                        </View>
                        <FavouriteButton book={item} />
                    </View>
                )}
            />
        </Screen>
    );
}

const styles = StyleSheet.create({
    list: {
        padding: spacing.lg,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    card: {
        flex: 1,
    },
});
