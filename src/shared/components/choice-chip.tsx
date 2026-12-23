import { Pressable } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import {
  CHECK_STROKE_WIDTH,
  CHIP_HIT_SLOP,
  IDLE_BORDER_WIDTH,
  SELECTED_BORDER_WIDTH,
} from "@/shared/constants/choice-chip"
import { fonts, radii, sizes, spacing } from "@/shared/theme"

interface ChoiceChipProps {
  label: string
  isSelected: boolean
  isDisabled?: boolean
  mode?: "radio" | "checkbox"
  onPress: () => void
}

export function ChoiceChip({
  label,
  isSelected,
  isDisabled = false,
  mode = "radio",
  onPress,
}: ChoiceChipProps) {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const chipColors = colors.chip.choice
  const isRadio = mode === "radio"

  function getBorderColor() {
    if (isSelected) {
      return chipColors.selectedBorder
    }
    if (isDisabled) {
      return chipColors.disabledBorder
    }

    return chipColors.border
  }

  function getTextColor() {
    if (isSelected) {
      return chipColors.selectedText
    }
    if (isDisabled) {
      return chipColors.disabledText
    }

    return chipColors.text
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled && !isSelected}
      hitSlop={CHIP_HIT_SLOP}
      accessibilityRole={isRadio ? "radio" : "checkbox"}
      accessibilityState={
        isRadio
          ? { selected: isSelected, disabled: isDisabled }
          : { checked: isSelected, disabled: isDisabled }
      }
      style={({ pressed }) => {
        return [
          styles.chip,
          {
            borderColor: getBorderColor(),
            borderWidth: isSelected ? SELECTED_BORDER_WIDTH : IDLE_BORDER_WIDTH,
            backgroundColor: isSelected
              ? chipColors.selectedBackground
              : "transparent",
            opacity: pressed ? motion.pressedOpacity : 1,
          },
        ]
      }}
    >
      {isSelected && (
        <Icon
          name="check"
          size={sizes.icon.xs}
          color={chipColors.selectedIcon}
          strokeWidth={CHECK_STROKE_WIDTH}
        />
      )}

      <Text variant="body" color={getTextColor()} style={styles.label}>
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
    height: sizes.button.sm,
    paddingHorizontal: spacing[3.5],
    borderRadius: radii.full,
  },
  label: {
    fontFamily: fonts.semibold,
  },
})
