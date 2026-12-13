/**
 * FlatList of BookCard. LoadingState / ErrorState (Retry -> refetch) / EmptyState.
 * Pull-to-refresh. Tap a card -> navigate(ROUTES.BOOK_DETAILS, { workId }).
 * 
 */
import { FlatList, RefreshControl, StyleSheet } from 'react-native';

import { getErrorMessage } from '@/api/getErrorMessage';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { LoadingState } from '@/components/LoadingState';
import { Screen } from '@/components/Screen';
import { useGetTrendingBooksQuery } from '@/features/books/api/booksApi';
import { BookCard } from '@/features/books/components/BookCard';
import { ROUTES } from '@/navigation/routes';
import type { HomeStackScreenProps } from '@/navigation/types';
import { spacing } from '@/theme/tokens';

export function HomeScreen({ navigation }: HomeStackScreenProps<typeof ROUTES.HOME>) {
    const { data, error, isLoading, isFetching, refetch } = useGetTrendingBooksQuery();

    if (isLoading) {
        return (
            <Screen padded={false}>
                <LoadingState message="Loading books…" />
            </Screen>
        );
    }

    if (error) {
        return (
            <Screen padded={false}>
                <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
            </Screen>
        );
    }

    if (!data?.length) {
        return (
            <Screen padded={false}>
                <EmptyState
                    icon="book-open"
                    title="No books yet"
                    hint="Pull to refresh or try again later."
                />
            </Screen>
        );
    }

    return (
        <Screen padded={false} edges={['left', 'right', 'bottom']}>
            <FlatList
                data={data}
                keyExtractor={(item) => item.workId}
                contentContainerStyle={styles.list}
                refreshControl={
                    <RefreshControl refreshing={isFetching && !isLoading} onRefresh={() => void refetch()} />
                }
                renderItem={({ item }) => (
                    <BookCard
                        book={item}
                        onPress={() => navigation.navigate(ROUTES.BOOK_DETAILS, { workId: item.workId })}
                    />
                )}
            />
        </Screen>
    );
}

const styles = StyleSheet.create({
    list: {
        padding: spacing.lg,
    },
});
