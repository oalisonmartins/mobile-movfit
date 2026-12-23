import Svg, { Path } from "react-native-svg"
import { GOOGLE_LOGO_PATHS } from "@/shared/constants/logo-paths"

interface GoogleLogoProps {
  size: number
}

export function GoogleLogo({ size }: GoogleLogoProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {GOOGLE_LOGO_PATHS.map(({ fill, d }) => {
        return <Path key={fill} fill={fill} d={d} />
      })}
    </Svg>
  )
}
