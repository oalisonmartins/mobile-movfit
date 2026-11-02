import { Check, Plus } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { radii, sizes, spacing } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { withAlpha } from "@/utils/colors/with-alpha"
import { Text } from "../Text"

const ACCENT_BACKGROUND_OPACITY = 0.14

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

  const getBorderColor = () => {
    if (hasAccent) return accentColor
    if (selected) return toggle.selectedBorder

    return toggle.border
  }

  const getBackgroundColor = () => {
    if (hasAccent) return withAlpha(accentColor, ACCENT_BACKGROUND_OPACITY)
    if (selected) return toggle.selectedBackground

    return toggle.background
  }

  const textColor = selected && !hasAccent ? toggle.selectedText : toggle.text

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole={isRadio ? "radio" : "checkbox"}
      accessibilityState={isRadio ? { selected, disabled } : { checked: selected, disabled }}
      style={[
        styles.container,
        {
          borderColor: getBorderColor(),
          backgroundColor: getBackgroundColor(),
          opacity: disabled ? 0.45 : 1,
        },
      ]}
    >
      {hasAccent ? (
        <View style={[styles.accentDot, { backgroundColor: accentColor }]} />
      ) : hasIcon ? (
        <Icon size={sizes.icon.xs} color={selected ? toggle.selectedText : toggle.icon} strokeWidth={3} />
      ) : null}
      <Text variant="label" color={textColor}>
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
