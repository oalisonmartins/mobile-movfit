import { useUnistyles } from "react-native-unistyles"
import { DEFAULT_STROKE_WIDTH, MORE_STROKE_WIDTH } from "@/constants/icon"
import { ICONS, type IconName } from "./icons"

interface IconProps {
  name: IconName
  size?: number
  color?: string
  strokeWidth?: number
  isFilled?: boolean
}

export const Icon = ({
  name,
  size,
  color,
  strokeWidth,
  isFilled,
}: IconProps) => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const LucideComponent = ICONS[name]
  const resolvedColor = color ?? colors.text.primary
  const defaultStrokeWidth =
    name === "more" ? MORE_STROKE_WIDTH : DEFAULT_STROKE_WIDTH

  return (
    <LucideComponent
      size={size ?? sizes.icon.xl}
      color={resolvedColor}
      fill={isFilled ? resolvedColor : "none"}
      strokeWidth={strokeWidth ?? defaultStrokeWidth}
    />
  )
}

export { ICONS, type IconName }
