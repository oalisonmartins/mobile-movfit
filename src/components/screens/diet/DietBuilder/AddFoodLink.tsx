import { PlusCircle } from "lucide-react-native"
import { Pressable, StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  mealName: string
  onPress: () => void
  label?: string
}

export const AddFoodLink = ({
  mealName,
  onPress,
  label = "Adicionar alimento",
}: Props) => {
  const {
    theme: { colors, spacing, sizes },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label} em ${mealName}`}
      style={({ pressed }) => [
        styles.container,
        {
          gap: spacing[1.5],
          minHeight: sizes.minTouch - 8,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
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
