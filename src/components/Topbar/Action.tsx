import type { LucideIcon } from "lucide-react-native"
import { IconButton } from "@/components/Button"

const ACTION_SIZE = 38

interface ActionProps {
  icon: LucideIcon
  onPress: () => void
  accessibilityLabel: string
  badge?: number
}

export const Action = ({ icon, onPress, accessibilityLabel, badge }: ActionProps) => {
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
