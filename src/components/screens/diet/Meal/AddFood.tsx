import { PlusCircle } from "lucide-react-native"
import { Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { useMeal } from "./context"

export const AddFood = () => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const { meal, entries, pendingPlannedFoods, onAddFood } = useMeal()
  const hasFoods = entries.length > 0 || pendingPlannedFoods.length > 0

  return (
    <Pressable
      onPress={onAddFood}
      accessibilityRole="button"
      accessibilityLabel={`Adicionar alimento em ${meal.name}`}
      style={({ pressed }) => ({
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[1.5],
        alignSelf: "flex-start",
        minHeight: sizes.minTouch - 8,
        opacity: pressed ? 0.6 : 1,
      })}
    >
      <PlusCircle size={sizes.icon.sm} color={colors.meal.addText} />
      <Text variant="label" color={colors.meal.addText}>
        {hasFoods ? "Adicionar outro alimento" : "Adicionar alimento"}
      </Text>
    </Pressable>
  )
}
