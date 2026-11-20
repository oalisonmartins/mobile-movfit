import { Check, Plus } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { motion, radii, sizes, spacing } from "@/constants/theme"
import { withAlpha } from "@/utils/colors/with-alpha"

const ACCENT_BACKGROUND_OPACITY = 0.14

type Props = {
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
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { toggle } = colors.chip
  const Icon = selected ? Check : Plus
  const hasAccent = selected && accentColor !== undefined
  const isRadio = mode === "radio"
  const hasIcon = !isRadio || selected

  const getBorderColor = () => {
    if (disabled) return colors.disabled.border
    if (hasAccent) return accentColor
    if (selected) return toggle.selectedBorder

    return toggle.border
  }

  const getBackgroundColor = () => {
    if (disabled) return colors.disabled.background
    if (hasAccent) return withAlpha(accentColor, ACCENT_BACKGROUND_OPACITY)
    if (selected) return toggle.selectedBackground

    return toggle.background
  }

  const textColor = disabled
    ? colors.disabled.text
    : selected && !hasAccent
      ? toggle.selectedText
      : toggle.text

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole={isRadio ? "radio" : "checkbox"}
      accessibilityState={
        isRadio ? { selected, disabled } : { checked: selected, disabled }
      }
      style={({ pressed }) => [
        styles.container,
        {
          borderColor: getBorderColor(),
          backgroundColor: getBackgroundColor(),
          opacity: pressed ? motion.pressedOpacity : 1,
        },
      ]}
    >
      {hasAccent ? (
        <View style={[styles.accentDot, { backgroundColor: accentColor }]} />
      ) : hasIcon ? (
        <Icon
          size={sizes.icon.xs}
          color={
            disabled
              ? colors.disabled.icon
              : selected
                ? toggle.selectedText
                : toggle.icon
          }
          strokeWidth={3}
        />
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
    borderWidth: 1,
  },
  accentDot: {
    width: 10,
    height: 10,
    borderRadius: radii.full,
  },
})
