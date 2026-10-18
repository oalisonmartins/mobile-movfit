import { Check, Plus } from "lucide-react-native"
import { Pressable, StyleSheet } from "react-native"
import { radii, sizes, spacing } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { Text } from "../Text"

type ChipToggleProps = {
  label: string
  selected: boolean
  onPress: () => void
}

export const ChipToggle = ({ label, selected, onPress }: ChipToggleProps) => {
  const { colors } = useTheme()
  const { toggle } = colors.chip
  const Icon = selected ? Check : Plus

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      style={[
        styles.container,
        {
          borderColor: selected ? toggle.selectedBorder : toggle.border,
          backgroundColor: selected ? toggle.selectedBackground : toggle.background,
        },
      ]}
    >
      <Icon size={sizes.icon.xs} color={selected ? toggle.selectedText : toggle.icon} strokeWidth={2.4} />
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
    height: sizes.minTouch,
    paddingHorizontal: spacing[3.5],
    borderRadius: radii.full,
    borderWidth: 1.5,
  },
})
