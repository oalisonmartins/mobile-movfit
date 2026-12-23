import type { LucideIcon } from "lucide-react-native"
import { Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Badge } from "./badge"
import { styles } from "./styles"

interface IconButtonProps {
  icon: LucideIcon
  accessibilityLabel: string
  badge?: number
  size?: number
  tone?: "card" | "track" | "ghost"
  iconColor?: string
  iconSize?: number
  onPress?: () => void
}

export function IconButton({
  icon: Icon,
  accessibilityLabel,
  badge,
  size,
  tone = "card",
  iconColor,
  iconSize,
  onPress,
}: IconButtonProps) {
  const {
    theme: { colors, sizes },
  } = useUnistyles()

  const dimension = size ?? sizes.iconButton

  styles.useVariants({ tone })

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={Math.max(0, (sizes.minTouch - dimension) / 2)}
      style={({ pressed }) => {
        return [
          styles.container,
          styles.dimension(dimension),
          pressed && styles.pressed,
        ]
      }}
    >
      <Icon
        size={iconSize ?? sizes.icon.md}
        color={iconColor ?? colors.topbar.iconButton.icon}
        strokeWidth={2}
      />

      {!!badge && <Badge count={badge} />}
    </Pressable>
  )
}
