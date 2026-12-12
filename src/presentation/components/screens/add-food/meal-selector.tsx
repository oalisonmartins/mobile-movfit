import { Pressable, ScrollView, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  MAX_FITTING_OPTIONS,
  OPTION_FONT_SIZE,
  OPTION_HEIGHT,
} from "@/constants/add-food/meal-selector"
import { fonts, radii, spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"
import { ADD_FOOD_COPY } from "@/presentation/copies/screens/add-food"

type Option = {
  id: string
  label: string
}

interface MealSelectorProps {
  options: Option[]
  selectedId?: string
  onChange: (id: string) => void
}

export const MealSelector = ({
  options,
  selectedId,
  onChange,
}: MealSelectorProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { mealSelector } = colors.addFood
  const isScrollable = options.length > MAX_FITTING_OPTIONS

  const renderOption = ({ id, label }: Option) => {
    const isSelected = id === selectedId

    return (
      <Pressable
        key={id}
        onPress={() => onChange(id)}
        accessibilityRole="radio"
        accessibilityState={{ checked: isSelected }}
        style={[
          styles.option,
          isScrollable ? styles.scrollableOption : styles.fittingOption,
          isSelected && { backgroundColor: mealSelector.selectedBackground },
        ]}
      >
        <Text
          style={styles.label}
          numberOfLines={1}
          color={isSelected ? mealSelector.selectedText : mealSelector.text}
        >
          {label}
        </Text>
      </Pressable>
    )
  }

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={ADD_FOOD_COPY.mealSelector}
      style={[styles.container, { backgroundColor: mealSelector.background }]}
    >
      {isScrollable ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {options.map(renderOption)}
        </ScrollView>
      ) : (
        options.map(renderOption)
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: spacing[1],
    borderRadius: radii.full,
  },
  scrollContent: {
    gap: spacing[1],
  },
  option: {
    height: OPTION_HEIGHT,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  fittingOption: {
    flex: 1,
    paddingHorizontal: spacing[2],
  },
  scrollableOption: {
    paddingHorizontal: spacing[4],
  },
  label: {
    fontFamily: fonts.bold,
    fontSize: OPTION_FONT_SIZE,
  },
})
