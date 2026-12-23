import { Path, Svg } from "react-native-svg"
import { APPLE_LOGO_PATH } from "@/shared/constants/logo-paths"

interface AppleLogoProps {
  size: number
  color: string
}

export function AppleLogo({ size, color }: AppleLogoProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path fill={color} d={APPLE_LOGO_PATH} />
    </Svg>
  )
}
