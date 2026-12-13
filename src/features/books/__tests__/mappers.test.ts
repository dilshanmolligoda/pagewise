import { OPEN_LIBRARY_COVERS_URL } from '@/config/env';
import { toBook, toBookDetails } from '@/features/books/mappers';

describe('books mappers', () => {
  it('strips /works/ from the key', () => {
    const book = toBook({
      key: '/works/OL45804W',
      title: 'Pride and Prejudice',
      author_name: ['Jane Austen'],
      first_publish_year: 1813,
    });
    expect(book.workId).toBe('OL45804W');
  });

  it('builds a cover URL from cover_i and handles a missing cover', () => {
    const withCover = toBook({
      key: 'OL45804W',
      title: 'Test',
      cover_i: 123,
    });
    const withoutCover = toBook({
      key: 'OL45804W',
      title: 'Test',
    });
    expect(withCover.coverUrl).toBe(`${OPEN_LIBRARY_COVERS_URL}/123-M.jpg`);
    expect(withoutCover.coverUrl).toBeNull();
  });

  it('normalises a description given as { value }', () => {
    const details = toBookDetails(
      {
        key: '/works/OL45804W',
        title: 'Pride and Prejudice',
        description: { value: 'A classic novel.' },
        subjects: ['Fiction'],
      },
      'OL45804W',
    );
    expect(details.description).toBe('A classic novel.');
  });
});