import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { RecipeCover } from "@/components/screens/recipes/RecipeCover"
import { radii, spacing } from "@/constants/theme"
import { RECIPE_EDITOR_COPY } from "@/copies/screens/recipe-editor"

const COVER_SIZE = 96
const ICON_SIZE = 22
const BORDER_WIDTH = 1.5

type Props = {
  imageUrl: string | null
  category: string | null
  isUploading?: boolean
  onPress?: () => void
}

export const CoverPicker = ({
  imageUrl,
  category,
  isUploading = false,
  onPress,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { recipes } = colors

  const renderContent = () => {
    if (isUploading) {
      return <ActivityIndicator color={recipes.coverPickerText} />
    }

    if (imageUrl) {
      return (
        <RecipeCover
          imageUrl={imageUrl}
          category={category}
          height={COVER_SIZE}
          iconSize={ICON_SIZE}
        />
      )
    }

    return (
      <>
        <Icon name="camera" size={ICON_SIZE} color={recipes.coverPickerText} />
        <Text variant="captionStrong" color={recipes.coverPickerText}>
          {RECIPE_EDITOR_COPY.cover}
        </Text>
      </>
    )
  }

  const boxStyle = [
    styles.box,
    {
      backgroundColor: recipes.coverPickerBackground,
      borderColor: recipes.coverPickerBorder,
    },
    imageUrl ? styles.filled : styles.empty,
  ]

  if (!onPress) {
    return <View style={boxStyle}>{renderContent()}</View>
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={isUploading}
      accessibilityRole="button"
      accessibilityLabel={
        imageUrl ? RECIPE_EDITOR_COPY.changeCover : RECIPE_EDITOR_COPY.addCover
      }
      accessibilityState={{ busy: isUploading }}
      style={({ pressed }) => [boxStyle, pressed && styles.pressed]}
    >
      {renderContent()}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  box: {
    width: COVER_SIZE,
    height: COVER_SIZE,
    borderRadius: radii["2xl"],
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[1],
    overflow: "hidden",
  },
  empty: {
    borderWidth: BORDER_WIDTH,
    borderStyle: "dashed",
  },
  filled: {
    borderWidth: 0,
  },
  pressed: {
    opacity: 0.7,
  },
})
