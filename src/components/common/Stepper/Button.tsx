import { Pressable, StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { radii, sizes } from "@/constants/theme"

const BUTTON_SIZE = 36
const BUTTON_HIT_SLOP = (sizes.minTouch - BUTTON_SIZE) / 2

type Props = {
  direction: "decrease" | "increase"
  accessibilityLabel: string
  isDisabled: boolean
  onPress: () => void
}

export const Button = ({
  direction,
  accessibilityLabel,
  isDisabled,
  onPress,
}: Props) => {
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
      style={({ pressed }) => [
        styles.button,
        {
          borderColor: isDisabled
            ? colors.disabled.border
            : colors.surface.borderStrong,
          opacity: pressed ? motion.pressedOpacity : 1,
        },
      ]}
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
