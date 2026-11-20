import type { LucideIcon } from "lucide-react-native"
import { useUnistyles } from "react-native-unistyles"
import { useButton } from "./context"

type Props = {
  icon: LucideIcon
}

export const Icon = ({ icon: IconComponent }: Props) => {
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
