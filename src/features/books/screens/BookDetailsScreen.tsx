/**
 * Reads route.params.workId, loads its own data with useGetBookByIdQuery(workId).
 * Header buttons: FavouriteButton + ShareButton (Day 5).
 * Put testID='book-details-title' on the title (Maestro deep-link flow).
 * Invalid workId (bad deep link) -> ErrorState with ERROR_MESSAGES.invalidLink.
 *
 */
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { getErrorMessage } from '@/api/getErrorMessage';
import { ErrorState } from '@/components/ErrorState';
import { LoadingState } from '@/components/LoadingState';
import { Screen } from '@/components/Screen';
import { ERROR_MESSAGES, WORK_ID_PATTERN } from '@/config/constants';
import { useGetBookByIdQuery } from '@/features/books/api/booksApi';
import { BookCover } from '@/features/books/components/BookCover';
import { FavouriteButton } from '@/features/favourites/components/FavouriteButton';
import type { BookDetailsScreenProps } from '@/navigation/types';
import { spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { ShareButton } from '@/features/sharing/components/ShareButton';

export function BookDetailsScreen({ route }: BookDetailsScreenProps) {
  const { workId } = route.params;
  const { colors } = useTheme();
  const isValidId = WORK_ID_PATTERN.test(workId);

  const { data, error, isLoading, refetch } = useGetBookByIdQuery(workId, {
    skip: !isValidId,
  });

  if (!isValidId) {
    return (
      <Screen>
        <ErrorState message={ERROR_MESSAGES.invalidLink} />
      </Screen>
    );
  }

  if (isLoading) {
    return (
      <Screen>
        <LoadingState message="Loading book…" />
      </Screen>
    );
  }

  if (error || !data) {
    return (
      <Screen>
        <ErrorState
          message={error ? getErrorMessage(error) : ERROR_MESSAGES.generic}
          onRetry={() => void refetch()}
        />
      </Screen>
    );
  }

  return (
    <Screen padded={false} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <BookCover coverUrl={data.coverUrl} size={120} />
          <View style={styles.meta}>
            <Text
              testID="book-details-title"
              style={[typography.title, { color: colors.textPrimary }]}
            >
              {data.title}
            </Text>
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm }]}>
              {data.authors}
            </Text>
            {data.year ? (
              <Text
                style={[typography.caption, { color: colors.textSecondary, marginTop: spacing.xs }]}
              >
                First published {data.year}
              </Text>
            ) : null}
            <View style={styles.actions}>
              <FavouriteButton
                book={{
                  workId: data.workId,
                  title: data.title,
                  authors: data.authors,
                  coverUrl: data.coverUrl,
                }}
              />
              <ShareButton book={{ workId: data.workId, title: data.title }} />
            </View>
          </View>
        </View>

        {data.description ? (
          <>
            <Text
              style={[typography.subtitle, { color: colors.textPrimary, marginTop: spacing.xl }]}
            >
              About
            </Text>
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm }]}>
              {data.description}
            </Text>
          </>
        ) : null}

        {data.subjects.length ? (
          <>
            <Text
              style={[typography.subtitle, { color: colors.textPrimary, marginTop: spacing.xl }]}
            >
              Subjects
            </Text>
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm }]}>
              {data.subjects.slice(0, 12).join(' · ')}
            </Text>
          </>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  meta: {
    flex: 1,
    justifyContent: 'center',
  },
  actions: {
    marginTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    alignSelf: 'flex-start',
  },
});
