import { type LucideIcon } from "lucide-react-native"
import { Pressable } from "react-native"
import { sizes } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { styles } from "./styles"

type Props = {
  icon: LucideIcon
  accessibilityLabel: string
  onPress: () => void
}

export const StepperButton = ({ icon: Icon, accessibilityLabel, onPress }: Props) => {
  const { colors } = useTheme()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: pressed ? colors.button.outline.backgroundPressed : colors.surface.subtle },
      ]}
    >
      <Icon size={sizes.icon.md} color={colors.input.text} />
    </Pressable>
  )
}
