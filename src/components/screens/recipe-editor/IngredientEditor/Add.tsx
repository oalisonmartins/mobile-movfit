import { Pressable, StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { sizes, spacing } from "@/constants/theme"
import { RECIPE_EDITOR_COPY } from "@/copies/screens/recipe-editor"

const ICON_SIZE = 18

type Props = {
  onPress: () => void
}

export const Add = ({ onPress }: Props) => {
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
