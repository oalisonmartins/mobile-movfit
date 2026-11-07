import type { LucideIcon } from "lucide-react-native"
import { IconButton } from "@/components/common/Button"

const ACTION_SIZE = 38

type Props = {
  icon: LucideIcon
  onPress: () => void
  accessibilityLabel: string
  badge?: number
}

export const Action = ({ icon, onPress, accessibilityLabel, badge }: Props) => {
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
