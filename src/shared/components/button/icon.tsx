import type { LucideIcon } from "lucide-react-native"
import { useUnistyles } from "react-native-unistyles"
import { useButton } from "@/shared/hooks/components/use-button"

interface IconProps {
  icon: LucideIcon
}

export function Icon({ icon: IconComponent }: IconProps) {
  const {
    theme: { sizes },
  } = useUnistyles()

  const { size, contentColor } = useButton()

  return (
    <IconComponent
      size={size === "sm" ? sizes.icon.sm : sizes.icon.md}
      color={contentColor}
      strokeWidth={2.2}
    />
  )
}
