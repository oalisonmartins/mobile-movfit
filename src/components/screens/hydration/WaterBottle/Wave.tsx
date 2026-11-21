import { StyleSheet } from "react-native"
import Svg, { Path } from "react-native-svg"

const WAVE_HEIGHT = 14
const WAVE_OFFSET = 12
const WAVE_PATH = "M0 8 Q16.5 2 33 8 T66 8 T99 8 T132 8 V14 H0 Z"

type Props = {
  width: number
  color: string
}

export const Wave = ({ width, color }: Props) => (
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

const styles = StyleSheet.create({
  wave: {
    position: "absolute",
    top: -WAVE_OFFSET,
    left: 0,
  },
})
