import type { LucideIcon } from "lucide-react-native"
import { ACTION_SIZE } from "@/constants/topbar"
import { IconButton } from "@/presentation/components/shared/button"

interface ActionProps {
  icon: LucideIcon
  accessibilityLabel: string
  badge?: number
  onPress: () => void
}

export const Action = ({
  icon,
  accessibilityLabel,
  badge,
  onPress,
}: ActionProps) => {
  return (
    <IconButton
      icon={icon}
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
      badge={badge}
      size={ACTION_SIZE}
      tone="ghost"
    />
  )
}
