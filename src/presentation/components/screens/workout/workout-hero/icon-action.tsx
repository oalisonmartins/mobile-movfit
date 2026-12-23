import type { LucideIcon } from "lucide-react-native"
import { Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"

interface IconActionProps {
  icon: LucideIcon
  accessibilityLabel: string
  onPress: () => void
}

export function IconAction({
  icon: Icon,
  accessibilityLabel,
  onPress,
}: IconActionProps) {
  const {
    theme: { colors, motion, radii, sizes },
  } = useUnistyles()
  const featuredButton = colors.button.featured

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => {
        return {
          width: sizes.button.lg,
          height: sizes.button.lg,
          borderRadius: radii.full,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: pressed
            ? featuredButton.backgroundPressed
            : featuredButton.background,
          opacity: pressed ? motion.pressedOpacity : 1,
        }
      }}
    >
      <Icon size={sizes.icon.md} color={featuredButton.text} />
    </Pressable>
  )
}
