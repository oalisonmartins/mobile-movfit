import { Pressable, StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, radii, sizes, spacing } from "@/constants/theme"

const CHECK_STROKE_WIDTH = 2.8
const IDLE_BORDER_WIDTH = 1
const SELECTED_BORDER_WIDTH = 1.5
const CHIP_HIT_SLOP = (sizes.minTouch - sizes.button.sm) / 2

type Props = {
  label: string
  isSelected: boolean
  onPress: () => void
  isDisabled?: boolean
  mode?: "radio" | "checkbox"
}

export const ChoiceChip = ({
  label,
  isSelected,
  onPress,
  isDisabled = false,
  mode = "radio",
}: Props) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const chipColors = colors.chip.choice
  const isRadio = mode === "radio"

  const getBorderColor = () => {
    if (isSelected) return chipColors.selectedBorder
    if (isDisabled) return chipColors.disabledBorder

    return chipColors.border
  }

  const getTextColor = () => {
    if (isSelected) return chipColors.selectedText
    if (isDisabled) return chipColors.disabledText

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
      style={({ pressed }) => [
        styles.chip,
        {
          borderColor: getBorderColor(),
          borderWidth: isSelected ? SELECTED_BORDER_WIDTH : IDLE_BORDER_WIDTH,
          backgroundColor: isSelected
            ? chipColors.selectedBackground
            : "transparent",
          opacity: pressed ? motion.pressedOpacity : 1,
        },
      ]}
    >
      {isSelected ? (
        <Icon
          name="check"
          size={sizes.icon.xs}
          color={chipColors.selectedIcon}
          strokeWidth={CHECK_STROKE_WIDTH}
        />
      ) : null}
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
