import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { ChoiceChip } from "@/presentation/components/shared/choice-chip"
import { Text } from "@/presentation/components/shared/text"
import { RECIPE_EDITOR_COPY } from "@/presentation/copies/screens/recipe-editor"

type Option = {
  key: string
  label: string
}

interface CategoryPickerProps {
  options: Option[]
  selectedKey: string | null
  onChange: (key: string) => void
}

export const CategoryPicker = ({
  options,
  selectedKey,
  onChange,
}: CategoryPickerProps) => (
  <View style={styles.container}>
    <Text variant="label" tone="secondary">
      {RECIPE_EDITOR_COPY.category}
    </Text>

    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={RECIPE_EDITOR_COPY.category}
      style={styles.chips}
    >
      {options.map(option => (
        <ChoiceChip
          key={option.key}
          label={option.label}
          isSelected={option.key === selectedKey}
          onPress={() => onChange(option.key)}
        />
      ))}
    </View>
  </View>
)

const styles = StyleSheet.create({
  container: {
    gap: spacing[2],
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing[2],
  },
})
