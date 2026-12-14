import { Check, Plus } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { CHIP_HIT_SLOP } from "@/constants/choice-chip"
import { ACCENT_BACKGROUND_OPACITY } from "@/constants/input"
import { motion, radii, sizes, spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"
import { withAlpha } from "@/utils/colors/with-alpha"

interface ChipToggleProps {
  label: string
  isSelected: boolean
  isDisabled?: boolean
  accentColor?: string
  mode?: "toggle" | "radio"
  onPress: () => void
}

export const ChipToggle = ({
  label,
  isSelected,
  isDisabled = false,
  accentColor,
  mode = "toggle",
  onPress,
}: ChipToggleProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  const { toggle } = colors.chip

  const Icon = isSelected ? Check : Plus
  const hasAccent = isSelected && accentColor !== undefined
  const isRadio = mode === "radio"
  const hasIcon = !isRadio || isSelected

  const getBorderColor = () => {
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

  const getBackgroundColor = () => {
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
