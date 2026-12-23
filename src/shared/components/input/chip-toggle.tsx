import { Check, Plus } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { CHIP_HIT_SLOP } from "@/shared/constants/choice-chip"
import { ACCENT_BACKGROUND_OPACITY } from "@/shared/constants/input"
import { withAlpha } from "@/shared/helpers/colors/with-alpha"
import { motion, radii, sizes, spacing } from "@/shared/theme"

interface ChipToggleProps {
  label: string
  isSelected: boolean
  isDisabled?: boolean
  accentColor?: string
  mode?: "toggle" | "radio"
  onPress: () => void
}

export function ChipToggle({
  label,
  isSelected,
  isDisabled = false,
  accentColor,
  mode = "toggle",
  onPress,
}: ChipToggleProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  const { toggle } = colors.chip

  const Icon = isSelected ? Check : Plus
  const hasAccent = isSelected && accentColor !== undefined
  const isRadio = mode === "radio"
  const hasIcon = !isRadio || isSelected

  function getBorderColor() {
    if (isDisabled) {
      return colors.disabled.border
    }
    if (hasAccent) {
      return accentColor
    }
    if (isSelected) {
      return toggle.selectedBorder
    }

    return toggle.border
  }

  function getBackgroundColor() {
    if (isDisabled) {
      return colors.disabled.background
    }
    if (hasAccent) {
      return withAlpha(accentColor, ACCENT_BACKGROUND_OPACITY)
    }
    if (isSelected) {
      return toggle.selectedBackground
    }

    return toggle.background
  }

  const textColor = isDisabled
    ? colors.disabled.text
    : isSelected && !hasAccent
      ? toggle.selectedText
      : toggle.text

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      hitSlop={CHIP_HIT_SLOP}
      accessibilityRole={isRadio ? "radio" : "checkbox"}
      accessibilityState={
        isRadio
          ? { selected: isSelected, disabled: isDisabled }
          : { checked: isSelected, disabled: isDisabled }
      }
      style={({ pressed }) => {
        return [
          styles.container,
          {
            borderColor: getBorderColor(),
            backgroundColor: getBackgroundColor(),
            opacity: pressed ? motion.pressedOpacity : 1,
          },
        ]
      }}
    >
      {hasAccent ? (
        <View style={[styles.accentDot, { backgroundColor: accentColor }]} />
      ) : (
        hasIcon && (
          <Icon
            size={sizes.icon.xs}
            color={
              isDisabled
                ? colors.disabled.icon
                : isSelected
                  ? toggle.selectedText
                  : toggle.icon
            }
            strokeWidth={3}
          />
        )
      )}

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
