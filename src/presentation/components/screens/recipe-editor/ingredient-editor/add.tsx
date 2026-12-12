import { Pressable } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { ICON_SIZE } from "@/constants/recipe-editor/ingredient-editor"
import { sizes, spacing } from "@/constants/theme"
import { Icon } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"
import { RECIPE_EDITOR_COPY } from "@/presentation/copies/screens/recipe-editor"

interface AddProps {
  onPress: () => void
}

export const Add = ({ onPress }: AddProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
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
