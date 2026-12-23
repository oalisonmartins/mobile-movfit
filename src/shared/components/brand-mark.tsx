import { useId } from "react"
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg"

import { useUnistyles } from "react-native-unistyles"
import { SHAPES } from "@/shared/constants/brand-mark"

interface BrandMarkProps {
  variant?: keyof typeof SHAPES
  height?: number
  color?: string
  gradient?: readonly [string, string]
}

export function BrandMark({
  variant = "symbol",
  height = 28,
  color,
  gradient,
}: BrandMarkProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const shape = SHAPES[variant]
  const gradientId = `brand-mark-${useId().replace(/[^a-zA-Z0-9]/g, "")}`
  const fill = gradient ? `url(#${gradientId})` : (color ?? colors.text.brand)

  return (
    <Svg width={height * shape.aspect} height={height} viewBox={shape.viewBox}>
      {!!gradient && (
        <Defs>
          <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={gradient[0]} />

            <Stop offset="1" stopColor={gradient[1]} />
          </LinearGradient>
        </Defs>
      )}

      <Path d={shape.path} fill={fill} fillRule="evenodd" />
    </Svg>
  )
}
