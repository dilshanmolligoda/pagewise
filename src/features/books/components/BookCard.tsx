/**
 * Cover, title, author(s), first publish year, FavouriteButton. Wrapped in React.memo.
 * 
 */
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BookCover } from '@/features/books/components/BookCover';
import type { Book } from '@/features/books/types';
import { FavouriteButton } from '@/features/favourites/components/FavouriteButton';
import { MIN_TOUCH_TARGET, radius, spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

type BookCardProps = {
    book: Book;
    onPress: () => void;
};

function BookCardComponent({ book, onPress }: BookCardProps) {
    const { colors } = useTheme();

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Open ${book.title}`}
            onPress={onPress}
            style={({ pressed }) => [
                styles.card,
                {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    opacity: pressed ? 0.85 : 1,
                },
            ]}
        >
            <BookCover coverUrl={book.coverUrl} />
            <View style={styles.content}>
                <Text style={[typography.subtitle, { color: colors.textPrimary }]} numberOfLines={2}>
                    {book.title}
                </Text>
                <Text style={[typography.body, { color: colors.textSecondary }]} numberOfLines={1}>
                    {book.authors}
                </Text>
                {book.year ? (
                    <Text style={[typography.caption, { color: colors.textSecondary }]}>{book.year}</Text>
                ) : null}
            </View>
            <FavouriteButton
                book={{
                    workId: book.workId,
                    title: book.title,
                    authors: book.authors,
                    coverUrl: book.coverUrl,
                }}
            />
        </Pressable>
    );
}

export const BookCard = memo(BookCardComponent);

const styles = StyleSheet.create({
    card: {
        minHeight: MIN_TOUCH_TARGET,
        flexDirection: 'row',
        gap: spacing.md,
        padding: spacing.md,
        borderWidth: 1,
        borderRadius: radius.md,
        marginBottom: spacing.md,
        alignItems: 'center',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        gap: spacing.xs,
    },
});
