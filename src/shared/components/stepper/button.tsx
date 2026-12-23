import { Pressable } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Icon } from "@/shared/components/icon"
import { BUTTON_HIT_SLOP, BUTTON_SIZE } from "@/shared/constants/stepper"
import { radii, sizes } from "@/shared/theme"

interface ButtonProps {
  direction: "decrease" | "increase"
  accessibilityLabel: string
  isDisabled: boolean
  onPress: () => void
}

export function Button({
  direction,
  accessibilityLabel,
  isDisabled,
  onPress,
}: ButtonProps) {
  const {
    theme: { colors, motion },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      hitSlop={BUTTON_HIT_SLOP}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: isDisabled }}
      style={({ pressed }) => {
        return [
          styles.button,
          {
            borderColor: isDisabled
              ? colors.disabled.border
              : colors.surface.borderStrong,
            opacity: pressed ? motion.pressedOpacity : 1,
          },
        ]
      }}
    >
      <Icon
        name={direction === "decrease" ? "minus" : "plus"}
        size={sizes.icon.sm}
        color={isDisabled ? colors.disabled.icon : colors.text.primary}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: radii.full,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
})
