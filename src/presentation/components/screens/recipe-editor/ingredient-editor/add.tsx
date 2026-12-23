import { Pressable } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { ICON_SIZE } from "@/presentation/constants/recipe-editor/ingredient-editor"
import { RECIPE_EDITOR_COPY } from "@/presentation/copies/screens/recipe-editor"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { sizes, spacing } from "@/shared/theme"

interface AddProps {
  onPress: () => void
}

export function Add({ onPress }: AddProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => {
        return [styles.container, pressed && styles.pressed]
      }}
    >
      <Icon name="plus" size={ICON_SIZE} color={colors.meal.addText} />

      <Text variant="bodyStrong" color={colors.meal.addText}>
        {RECIPE_EDITOR_COPY.addIngredient}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    minHeight: sizes.minTouch,
  },
  pressed: {
    opacity: 0.7,
  },
})
