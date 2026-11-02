import { Check, Plus } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { radii, sizes, spacing } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { Text } from "../Text"

type ChipToggleProps = {
  label: string
  selected: boolean
  onPress: () => void
  disabled?: boolean
  accentColor?: string
  mode?: "toggle" | "radio"
}

export const ChipToggle = ({
  label,
  selected,
  onPress,
  disabled = false,
  accentColor,
  mode = "toggle",
}: ChipToggleProps) => {
  const { colors } = useTheme()
  const { toggle } = colors.chip
  const Icon = selected ? Check : Plus
  const hasAccent = selected && accentColor !== undefined
  const isRadio = mode === "radio"
  const hasIcon = !isRadio || selected

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole={isRadio ? "radio" : "checkbox"}
      accessibilityState={isRadio ? { selected, disabled } : { checked: selected, disabled }}
      style={[
        styles.container,
        {
          borderColor: hasAccent ? accentColor : selected ? toggle.selectedBorder : toggle.border,
          backgroundColor: selected ? toggle.selectedBackground : toggle.background,
          opacity: disabled ? 0.45 : 1,
        },
      ]}
    >
      {hasAccent ? (
        <View style={[styles.accentDot, { backgroundColor: accentColor }]} />
      ) : hasIcon ? (
        <Icon size={sizes.icon.xs} color={selected ? toggle.selectedText : toggle.icon} strokeWidth={3} />
      ) : null}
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
  accentDot: {
    width: 10,
    height: 10,
    borderRadius: radii.full,
  },
})
