import { CookingPot } from "lucide-react-native"
import { Pressable, StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  mealName: string
  onPress: () => void
}

export const AddRecipeLink = ({ mealName, onPress }: Props) => {
  const {
    theme: { colors, spacing, sizes },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Criar receita em ${mealName}`}
      style={({ pressed }) => [
        styles.container,
        {
          gap: spacing[1.5],
          minHeight: sizes.minTouch - 8,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <CookingPot size={sizes.icon.sm} color={colors.meal.addText} />
      <Text variant="label" color={colors.meal.addText}>
        Criar receita
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
  },
})
