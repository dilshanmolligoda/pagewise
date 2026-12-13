/**
 * Share.share({ message }) from react-native.
 * Put the pagewise:// link in the MESSAGE (Android ignores `url`),
 * plus the https://openlibrary.org/works/<id> link as a fallback for chat apps.
 */
import { Share } from 'react-native';

import { buildBookLink } from '@/features/sharing/deepLinks';

type ShareableBook = {
  workId: string;
  title: string;
};

export async function shareBook(book: ShareableBook): Promise<void> {
  const deepLink = buildBookLink(book.workId);
  const webLink = `https://openlibrary.org/works/${book.workId}`;

  await Share.share({
    message: `Check out "${book.title}" on Pagewise:\n${deepLink}\n\nOpen Library: ${webLink}`,
  });
}
