import { useUnistyles } from "react-native-unistyles"
import { ICONS, type IconName } from "./icons"

const DEFAULT_STROKE_WIDTH = 1.8
const MORE_STROKE_WIDTH = 3.2

type Props = {
  name: IconName
  size?: number
  color?: string
  strokeWidth?: number
  isFilled?: boolean
}

export const Icon = ({ name, size, color, strokeWidth, isFilled }: Props) => {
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
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    />
  )
}

export { ICONS, type IconName }
