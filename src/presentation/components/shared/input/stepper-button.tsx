import { type LucideIcon } from "lucide-react-native"
import { Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { sizes } from "@/constants/theme"
import { styles } from "./styles"

interface StepperButtonProps {
  icon: LucideIcon
  accessibilityLabel: string
  onPress: () => void
}

export const StepperButton = ({
  icon: Icon,
  accessibilityLabel,
  onPress,
}: StepperButtonProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: pressed
            ? colors.button.outline.backgroundPressed
            : colors.surface.subtle,
        },
      ]}
    >
      <Icon size={sizes.icon.md} color={colors.input.text} />
    </Pressable>
  )
}
