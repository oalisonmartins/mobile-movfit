import { Check, Plus } from "lucide-react-native"
import { Pressable, StyleSheet } from "react-native"
import { radii, sizes, spacing } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { Text } from "../Text"

type ChipToggleProps = {
  label: string
  selected: boolean
  onPress: () => void
  disabled?: boolean
}

export const ChipToggle = ({ label, selected, onPress, disabled = false }: ChipToggleProps) => {
  const { colors } = useTheme()
  const { toggle } = colors.chip
  const Icon = selected ? Check : Plus

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected, disabled }}
      style={[
        styles.container,
        {
          borderColor: selected ? toggle.selectedBorder : toggle.border,
          backgroundColor: selected ? toggle.selectedBackground : toggle.background,
          opacity: disabled ? 0.45 : 1,
        },
      ]}
    >
      <Icon size={sizes.icon.xs} color={selected ? toggle.selectedText : toggle.icon} strokeWidth={3} />
      <Text variant="label" color={selected ? toggle.selectedText : toggle.text}>
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
    height: sizes.button.sm,
    paddingHorizontal: spacing[3.5],
    borderRadius: radii.full,
    borderWidth: 1.5,
  },
})
