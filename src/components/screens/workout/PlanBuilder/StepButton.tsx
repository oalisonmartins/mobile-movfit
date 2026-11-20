import { type LucideIcon } from "lucide-react-native"
import { Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { styles } from "./styles"

type Props = {
  icon: LucideIcon
  accessibilityLabel: string
  isDisabled: boolean
  onPress: () => void
}

export const StepButton = ({
  icon: Icon,
  accessibilityLabel,
  isDisabled,
  onPress,
}: Props) => {
  const {
    theme: { colors, radii, sizes },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: isDisabled }}
      style={({ pressed }) => [
        styles.button,
        {
          width: sizes.minTouch,
          borderRadius: radii.control,
          backgroundColor: pressed
            ? colors.button.outline.backgroundPressed
            : "transparent",
        },
      ]}
    >
      <Icon
        size={sizes.icon.sm}
        color={isDisabled ? colors.disabled.icon : colors.input.text}
        strokeWidth={2.5}
      />
    </Pressable>
  )
}
