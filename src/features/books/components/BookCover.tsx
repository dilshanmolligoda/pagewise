/**
 * expo-image with a placeholder (Feather 'book') when there is no cover.
 *
 */
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { StyleSheet, View, type ImageStyle, type StyleProp, type ViewStyle } from 'react-native';

import { iconSize, radius } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

type BookCoverProps = {
  coverUrl: string | null;
  size?: number;
  style?: StyleProp<ImageStyle>;
};

export function BookCover({ coverUrl, size = 72, style }: BookCoverProps) {
  const { colors } = useTheme();
  const dimensions: ImageStyle = {
    width: size,
    height: size * 1.45,
    borderRadius: radius.sm,
  };

  if (!coverUrl) {
    return (
      <View
        style={[
          styles.placeholder,
          dimensions as ViewStyle,
          { backgroundColor: colors.surfaceAlt },
          style as StyleProp<ViewStyle>,
        ]}
      >
        <Feather name="book" size={iconSize.lg} color={colors.textSecondary} />
      </View>
    );
  }

  return (
    <Image
      source={{ uri: coverUrl }}
      style={[dimensions, style]}
      contentFit="cover"
      transition={200}
    />
  );
}

const styles = StyleSheet.create({
  placeholder: {
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
