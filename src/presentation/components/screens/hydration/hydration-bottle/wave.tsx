import Svg, { Path } from "react-native-svg"
import { StyleSheet } from "react-native-unistyles"
import {
  WAVE_HEIGHT,
  WAVE_OFFSET,
  WAVE_PATH,
} from "@/presentation/constants/hydration/hydration-bottle"

interface WaveProps {
  width: number
  color: string
}

export function Wave({ width, color }: WaveProps) {
  return (
    <Svg
      width={width}
      height={WAVE_HEIGHT}
      viewBox={`0 0 132 ${WAVE_HEIGHT}`}
      preserveAspectRatio="none"
      style={styles.wave}
    >
      <Path d={WAVE_PATH} fill={color} />
    </Svg>
  )
}

const styles = StyleSheet.create({
  wave: {
    position: "absolute",
    top: -WAVE_OFFSET,
    left: 0,
  },
})
