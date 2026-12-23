import { PlusCircle } from "lucide-react-native"
import { Pressable } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"

interface AddFoodLinkProps {
  mealName: string
  label?: string
  onPress: () => void
}

export function AddFoodLink({
  mealName,
  label = "Adicionar alimento",
  onPress,
}: AddFoodLinkProps) {
  const {
    theme: { colors, spacing, sizes },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label} em ${mealName}`}
      style={({ pressed }) => {
        return [
          styles.container,
          {
            gap: spacing[1.5],
            minHeight: sizes.minTouch - 8,
            opacity: pressed ? 0.7 : 1,
          },
        ]
      }}
    >
      <PlusCircle size={sizes.icon.sm} color={colors.meal.addText} />

      <Text variant="label" color={colors.meal.addText}>
        {label}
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
