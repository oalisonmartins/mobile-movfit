import { ActivityIndicator, Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  BORDER_WIDTH,
  COVER_SIZE,
  ICON_SIZE,
} from "@/constants/recipe-editor/cover-picker"
import { radii, spacing } from "@/constants/theme"
import { RecipeCover } from "@/presentation/components/screens/recipes/recipe-cover"
import { Icon } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"
import { RECIPE_EDITOR_COPY } from "@/presentation/copies/screens/recipe-editor"

interface CoverPickerProps {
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
}: CoverPickerProps) => {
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
