import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { RECIPE_EDITOR_COPY } from "@/presentation/copies/screens/recipe-editor"
import { ChoiceChip } from "@/shared/components/choice-chip"
import { Text } from "@/shared/components/text"
import { spacing } from "@/shared/theme"

type Option = {
  key: string
  label: string
}

interface CategoryPickerProps {
  options: Option[]
  selectedKey: string | null
  onChange: (key: string) => void
}

export function CategoryPicker({
  options,
  selectedKey,
  onChange,
}: CategoryPickerProps) {
  return (
    <View style={styles.container}>
      <Text variant="label" tone="secondary">
        {RECIPE_EDITOR_COPY.category}
      </Text>

      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={RECIPE_EDITOR_COPY.category}
        style={styles.chips}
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
      </View>
    </View>
  )
}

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
