import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  OPTION_FONT_SIZE,
  OPTION_HEIGHT,
  OPTION_RADIUS,
  OPTION_WIDTH,
  SELECTED_BORDER_WIDTH,
} from "@/presentation/constants/recipe-detail/portion-selector"
import { RECIPE_DETAIL_COPY } from "@/presentation/copies/screens/recipe-detail"
import { Text } from "@/shared/components/text"
import { fonts, spacing } from "@/shared/theme"

type Option = {
  value: number
  label: string
}

interface PortionSelectorProps {
  options: readonly Option[]
  selectedValue: number
  onChange: (value: number) => void
}

export function PortionSelector({
  options,
  selectedValue,
  onChange,
}: PortionSelectorProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { recipes } = colors

  return (
    <View style={styles.container}>
      <Text variant="bodyStrong" tone="secondary">
        {RECIPE_DETAIL_COPY.portions}
      </Text>

      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={RECIPE_DETAIL_COPY.portions}
        style={styles.options}
      >
        {options.map(option => {
          const isSelected = option.value === selectedValue

          return (
            <Pressable
              key={option.value}
              onPress={() => {
                onChange(option.value)
              }}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
              accessibilityLabel={RECIPE_DETAIL_COPY.describePortionLabel(
                option.label,
              )}
              style={[
                styles.option,
                isSelected
                  ? {
                      backgroundColor: recipes.portionSelectedBackground,
                      borderWidth: SELECTED_BORDER_WIDTH,
                      borderColor: recipes.portionSelectedBorder,
                    }
                  : { borderWidth: 1, borderColor: recipes.portionBorder },
              ]}
            >
              <Text
                style={styles.label}
                color={
                  isSelected ? recipes.portionSelectedText : recipes.portionText
                }
              >
                {option.label}
              </Text>
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  options: {
    flexDirection: "row",
    gap: spacing[1.5],
  },
  option: {
    width: OPTION_WIDTH,
    height: OPTION_HEIGHT,
    borderRadius: OPTION_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontFamily: fonts.extrabold,
    fontSize: OPTION_FONT_SIZE,
  },
})
