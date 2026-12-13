import {
  buildBookLink,
  parseBookLink,
} from '@/features/sharing/deepLinks';

describe('deep links', () => {
  it('buildBookLink creates pagewise://book/<workId>', () => {
    expect(buildBookLink('OL45804W')).toBe('pagewise://book/OL45804W');
  });

  it('parseBookLink returns the workId for a valid link', () => {
    expect(parseBookLink('pagewise://book/OL45804W')).toBe('OL45804W');
  });

  it('parseBookLink returns null for a wrong path or an invalid id', () => {
    expect(parseBookLink('pagewise://item/OL45804W')).toBeNull();
    expect(parseBookLink('pagewise://book/NOTVALID')).toBeNull();
    expect(parseBookLink('https://openlibrary.org/works/OL45804W')).toBeNull();
  });
});