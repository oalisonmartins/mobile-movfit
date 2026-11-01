import { Pressable, StyleSheet } from "react-native"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"

interface ChoiceChipProps {
  label: string
  isSelected: boolean
  onPress: () => void
}

export const ChoiceChip = ({ label, isSelected, onPress }: ChoiceChipProps) => {
  const { colors, radii, spacing, sizes } = useTheme()
  const toggle = colors.chip.toggle

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected: isSelected }}
      style={[
        styles.chip,
        {
          height: sizes.button.sm,
          paddingHorizontal: spacing[3],
          borderRadius: radii.full,
          borderColor: isSelected ? toggle.selectedBorder : toggle.border,
          backgroundColor: isSelected ? toggle.selectedBackground : toggle.background,
        },
      ]}
    >
      <Text variant="label" color={isSelected ? toggle.selectedText : toggle.text}>
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  chip: {
    justifyContent: "center",
    borderWidth: 1.5,
  },
})
