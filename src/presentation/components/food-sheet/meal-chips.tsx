import { Pressable, ScrollView } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import type { DietMeal } from "@/shared/contracts/diet"

interface MealChipsProps {
  meals: DietMeal[]
  value?: string
  onChange: (mealId: string) => void
}

export function MealChips({ meals, value, onChange }: MealChipsProps) {
  const {
    theme: { colors, radii, sizes, spacing, motion },
  } = useUnistyles()
  const diet = colors.diet

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      accessibilityRole="radiogroup"
      accessibilityLabel="Refeição"
      contentContainerStyle={[styles.container, { gap: spacing[1.5] }]}
    >
      {meals.map(meal => {
        const isSelected = meal.id === value
        const chip = isSelected ? diet.mealChipActive : diet.mealChip

        return (
          <Pressable
            key={meal.id}
            onPress={() => {
              onChange(meal.id)
            }}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={`Registrar em ${meal.name}`}
            style={({ pressed }) => {
              return {
                height: sizes.button.sm,
                justifyContent: "center",
                paddingHorizontal: spacing[3],
                borderRadius: radii.full,
                borderWidth: 1,
                borderColor: chip.border,
                backgroundColor: chip.background,
                opacity: pressed ? motion.pressedOpacity : 1,
              }
            }}
          >
            <Text variant="label" color={chip.text}>
              {meal.name}
            </Text>
          </Pressable>
        )
      })}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
})
