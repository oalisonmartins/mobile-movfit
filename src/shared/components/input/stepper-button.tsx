import { type LucideIcon } from "lucide-react-native"
import { Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { sizes } from "@/shared/theme"
import { styles } from "./styles"

interface StepperButtonProps {
  icon: LucideIcon
  accessibilityLabel: string
  onPress: () => void
}

export function StepperButton({
  icon: Icon,
  accessibilityLabel,
  onPress,
}: StepperButtonProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => {
        return [
          styles.button,
          {
            backgroundColor: pressed
              ? colors.button.outline.backgroundPressed
              : colors.surface.subtle,
          },
        ]
      }}
    >
      <Icon size={sizes.icon.md} color={colors.input.text} />
    </Pressable>
  )
}
