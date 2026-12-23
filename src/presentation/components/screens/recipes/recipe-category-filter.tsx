import { ScrollView, View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { RECIPES_COPY } from "@/presentation/copies/screens/recipes"
import { ChoiceChip } from "@/shared/components/choice-chip"
import { spacing } from "@/shared/theme"

type Option = {
  key: string
  label: string
}

interface RecipeCategoryFilterProps {
  options: Option[]
  selectedKey: string
  onChange: (key: string) => void
}

export function RecipeCategoryFilter({
  options,
  selectedKey,
  onChange,
}: RecipeCategoryFilterProps) {
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={RECIPES_COPY.categoryLabel}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {options.map(option => {
          return (
            <ChoiceChip
              key={option.key}
              label={option.label}
              isSelected={option.key === selectedKey}
              onPress={() => {
                onChange(option.key)
              }}
            />
          )
        })}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: spacing[2],
  },
})
