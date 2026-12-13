/**
 * API shapes: SearchResponse / TrendingResponse docs, WorkResponse (description can be
 * a string OR { value: string }). App model: Book { workId, title, authors, coverUrl, year }.
 * 
 */
export type SearchDoc = {
    key: string;
    title?: string;
    author_name?: string[];
    cover_i?: number;
    first_publish_year?: number;
};

export type SearchResponse = {
    numFound?: number;
    docs: SearchDoc[];
};

export type TrendingWork = SearchDoc & {
    author_names?: string[];
};

export type TrendingResponse = {
    works: TrendingWork[];
};

export type WorkResponse = {
    key: string;
    title?: string;
    description?: string | { value: string };
    covers?: number[];
    subjects?: string[];
    first_publish_date?: string;
    authors?: { author: { key: string } }[];
};

export type Book = {
    workId: string;
    title: string;
    authors: string;
    coverUrl: string | null;
    year: number | null;
};

export type BookDetails = Book & {
    description: string | null;
    subjects: string[];
};
