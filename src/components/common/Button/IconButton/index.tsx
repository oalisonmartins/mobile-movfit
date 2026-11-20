import type { LucideIcon } from "lucide-react-native"
import { Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Badge } from "./Badge"
import { styles } from "./styles"

type Props = {
  icon: LucideIcon
  onPress?: () => void
  accessibilityLabel: string
  badge?: number
  size?: number
  tone?: "card" | "track" | "ghost"
  iconColor?: string
  iconSize?: number
}

export const IconButton = ({
  icon: Icon,
  onPress,
  accessibilityLabel,
  badge,
  size,
  tone = "card",
  iconColor,
  iconSize,
}: Props) => {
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
      style={({ pressed }) => [
        styles.container,
        styles.dimension(dimension),
        pressed && styles.pressed,
      ]}
    >
      <Icon
        size={iconSize ?? sizes.icon.md}
        color={iconColor ?? colors.topbar.iconButton.icon}
        strokeWidth={2}
      />

      {badge ? <Badge count={badge} /> : null}
    </Pressable>
  )
}
