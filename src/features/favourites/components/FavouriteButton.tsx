/**
 * IconButton with Feather 'heart' (filled colour when saved). Dispatches toggleFavourite.
 * accessibilityLabel changes: 'Add to reading list' / 'Remove from reading list'.
 * 
 */
import { IconButton } from '@/components/IconButton';
import {
    toggleFavourite,
    type FavouriteBook,
} from '@/features/favourites/favouritesSlice';
import { selectIsFavourite } from '@/features/favourites/selectors';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useTheme } from '@/theme/useTheme';

type FavouriteButtonProps = {
    book: FavouriteBook;
};

export function FavouriteButton({ book }: FavouriteButtonProps) {
    const { colors } = useTheme();
    const dispatch = useAppDispatch();
    const isFavourite = useAppSelector(selectIsFavourite(book.workId));

    return (
        <IconButton
            name="heart"
            accessibilityLabel={
                isFavourite ? 'Remove from reading list' : 'Add to reading list'
            }
            color={isFavourite ? colors.favourite : colors.textSecondary}
            onPress={() => {
                dispatch(toggleFavourite(book));
            }}
        />
    );
}
