import type { LucideIcon } from "lucide-react-native"
import { IconButton } from "@/shared/components/button"
import { ACTION_SIZE } from "@/shared/constants/topbar"

interface ActionProps {
  icon: LucideIcon
  accessibilityLabel: string
  badge?: number
  onPress: () => void
}

export function Action({
  icon,
  accessibilityLabel,
  badge,
  onPress,
}: ActionProps) {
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
