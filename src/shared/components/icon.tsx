import { useUnistyles } from "react-native-unistyles"
import {
  DEFAULT_STROKE_WIDTH,
  MORE_STROKE_WIDTH,
} from "@/shared/constants/icon"
import { ICONS } from "@/shared/constants/icons"
import { IconName } from "@/shared/types/icon"

interface IconProps {
  name: IconName
  size?: number
  color?: string
  strokeWidth?: number
  isFilled?: boolean
}

export function Icon({ name, size, color, strokeWidth, isFilled }: IconProps) {
  const {
    theme: { colors, sizes },
  } = useUnistyles()

  const IconComponent = ICONS[name]
  const resolvedColor = color ?? colors.text.primary
  const defaultStrokeWidth =
    name === "more" ? MORE_STROKE_WIDTH : DEFAULT_STROKE_WIDTH

  return (
    <IconComponent
      size={size ?? sizes.icon.xl}
      color={resolvedColor}
      fill={isFilled ? resolvedColor : "none"}
      strokeWidth={strokeWidth ?? defaultStrokeWidth}
    />
  )
}
