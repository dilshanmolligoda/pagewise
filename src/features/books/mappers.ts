/**
 * toBook(doc): '/works/OL45804W' -> 'OL45804W', cover_i -> `${OPEN_LIBRARY_COVERS_URL}/${id}-M.jpg`,
 * author_name[] -> 'A, B'. toBookDetails(work): normalise description, subjects.
 * Pure functions: easy to unit test.
 * 
 */
import { OPEN_LIBRARY_COVERS_URL } from '@/config/env';
import type {
    Book,
    BookDetails,
    SearchDoc,
    TrendingWork,
    WorkResponse,
} from '@/features/books/types';

function extractWorkId(key: string): string {
    const parts = key.split('/');
    return parts[parts.length - 1] ?? key;
}

function coverUrlFromId(coverId?: number): string | null {
    if (!coverId) {
        return null;
    }
    return `${OPEN_LIBRARY_COVERS_URL}/${coverId}-M.jpg`;
}

export function toBook(doc: SearchDoc | TrendingWork): Book {
    const authors =
        ('author_name' in doc && doc.author_name?.length
            ? doc.author_name
            : 'author_names' in doc
                ? doc.author_names
                : undefined) ?? [];

    return {
        workId: extractWorkId(doc.key),
        title: doc.title?.trim() || 'Untitled',
        authors: authors.length ? authors.join(', ') : 'Unknown author',
        coverUrl: coverUrlFromId(doc.cover_i),
        year: doc.first_publish_year ?? null,
    };
}

export function toBookDetails(work: WorkResponse, workId: string): BookDetails {
    const description =
        typeof work.description === 'string'
            ? work.description
            : work.description?.value ?? null;

    return {
        workId,
        title: work.title?.trim() || 'Untitled',
        authors: 'Unknown author',
        coverUrl: coverUrlFromId(work.covers?.[0]),
        year: work.first_publish_date
            ? Number.parseInt(work.first_publish_date.slice(0, 4), 10) || null
            : null,
        description,
        subjects: work.subjects ?? [],
    };
}
