import { ActivityIndicator, Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { RecipeCover } from "@/presentation/components/screens/recipes/recipe-cover"
import {
  BORDER_WIDTH,
  COVER_SIZE,
  ICON_SIZE,
} from "@/presentation/constants/recipe-editor/cover-picker"
import { RECIPE_EDITOR_COPY } from "@/presentation/copies/screens/recipe-editor"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { radii, spacing } from "@/shared/theme"

interface CoverPickerProps {
  imageUrl: string | null
  category: string | null
  isUploading?: boolean
  onPress?: () => void
}

export function CoverPicker({
  imageUrl,
  category,
  isUploading = false,
  onPress,
}: CoverPickerProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { recipes } = colors

  function renderContent() {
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
      style={({ pressed }) => {
        return [boxStyle, pressed && styles.pressed]
      }}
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
