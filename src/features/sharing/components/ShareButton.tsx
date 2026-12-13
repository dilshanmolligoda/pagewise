/**
 * IconButton with Feather 'share-2' that calls shareBook(book).
 * 
 */
import { IconButton } from '@/components/IconButton';
import { shareBook } from '@/features/sharing/shareBook';
import { useTheme } from '@/theme/useTheme';

type ShareButtonProps = {
    book: {
        workId: string;
        title: string;
    };
};

export function ShareButton({ book }: ShareButtonProps) {
    const { colors } = useTheme();

    return (
        <IconButton
            name="share-2"
            accessibilityLabel={`Share ${book.title}`}
            color={colors.textPrimary}
            onPress={() => {
                void shareBook(book);
            }}
        />
    );
}
