import { ScrollView, View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { ChoiceChip } from "@/presentation/components/shared/choice-chip"
import { RECIPES_COPY } from "@/presentation/copies/screens/recipes"

type Option = {
  key: string
  label: string
}

interface RecipeCategoryFilterProps {
  options: Option[]
  selectedKey: string
  onChange: (key: string) => void
}

export const RecipeCategoryFilter = ({
  options,
  selectedKey,
  onChange,
}: RecipeCategoryFilterProps) => (
  <View
    accessibilityRole="radiogroup"
    accessibilityLabel={RECIPES_COPY.categoryLabel}
  >
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {options.map(option => (
        <ChoiceChip
          key={option.key}
          label={option.label}
          isSelected={option.key === selectedKey}
          onPress={() => onChange(option.key)}
        />
      ))}
    </ScrollView>
  </View>
)

const styles = StyleSheet.create({
  content: {
    gap: spacing[2],
  },
})
