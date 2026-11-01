import { PlusCircle } from "lucide-react-native"
import { Pressable, StyleSheet } from "react-native"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"

interface AddFoodLinkProps {
  mealName: string
  onPress: () => void
}

export const AddFoodLink = ({ mealName, onPress }: AddFoodLinkProps) => {
  const { colors, spacing, sizes } = useTheme()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Adicionar alimento em ${mealName}`}
      style={({ pressed }) => [
        styles.container,
        { gap: spacing[1.5], minHeight: sizes.minTouch - 8, opacity: pressed ? 0.7 : 1 },
      ]}
    >
      <PlusCircle size={sizes.icon.sm} color={colors.meal.addText} />
      <Text variant="label" color={colors.meal.addText}>
        Adicionar alimento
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
