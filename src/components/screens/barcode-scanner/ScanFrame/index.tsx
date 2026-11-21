import { type ReactNode, useEffect } from "react"
import { StyleSheet, View } from "react-native"
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { BARCODE_SCANNER_COPY } from "@/copies/screens/barcode-scanner"

const FRAME_HEIGHT = 180
const FRAME_SIDE_MARGIN = 45
const CORNER_SIZE = 34
const CORNER_WIDTH = 4
const CORNER_RADIUS = 18
const LINE_INSET = 16
const LINE_HEIGHT = 2
const LINE_TRAVEL = FRAME_HEIGHT - LINE_INSET * 2
const SWEEP_DURATION = 1600

type Props = {
  isScanning: boolean
  children?: ReactNode
}

const CORNERS = [
  { key: "topLeft", top: 0, left: 0, borderTopLeftRadius: CORNER_RADIUS },
  { key: "topRight", top: 0, right: 0, borderTopRightRadius: CORNER_RADIUS },
  {
    key: "bottomLeft",
    bottom: 0,
    left: 0,
    borderBottomLeftRadius: CORNER_RADIUS,
  },
  {
    key: "bottomRight",
    bottom: 0,
    right: 0,
    borderBottomRightRadius: CORNER_RADIUS,
  },
] as const

export const ScanFrame = ({ isScanning, children }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { scanner } = colors
  const progress = useSharedValue(0)

  useEffect(() => {
    progress.value = isScanning
      ? withRepeat(
          withTiming(1, {
            duration: SWEEP_DURATION,
            easing: Easing.inOut(Easing.quad),
          }),
          -1,
          true,
        )
      : withTiming(0.5)
  }, [isScanning, progress])

  const lineStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: progress.value * LINE_TRAVEL }],
  }))

  return (
    <View style={styles.container} pointerEvents="box-none">
      <View style={[styles.side, { backgroundColor: scanner.overlay }]} />
      <View
        accessible
        accessibilityLabel={BARCODE_SCANNER_COPY.frameLabel}
        style={styles.frame}
      >
        {CORNERS.map(({ key, ...corner }) => (
          <View
            key={key}
            style={[
              styles.corner,
              corner,
              { borderColor: scanner.frame },
              "top" in corner
                ? { borderTopWidth: CORNER_WIDTH }
                : { borderBottomWidth: CORNER_WIDTH },
              "left" in corner
                ? { borderLeftWidth: CORNER_WIDTH }
                : { borderRightWidth: CORNER_WIDTH },
            ]}
          />
        ))}
        <Animated.View
          style={[
            styles.line,
            { backgroundColor: scanner.frame, shadowColor: scanner.frame },
            lineStyle,
          ]}
        />
        {children}
      </View>
      <View style={[styles.side, { backgroundColor: scanner.overlay }]} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    height: FRAME_HEIGHT,
  },
  side: {
    width: FRAME_SIDE_MARGIN,
  },
  frame: {
    flex: 1,
  },
  corner: {
    position: "absolute",
    width: CORNER_SIZE,
    height: CORNER_SIZE,
  },
  line: {
    position: "absolute",
    left: LINE_INSET,
    right: LINE_INSET,
    top: LINE_INSET,
    height: LINE_HEIGHT,
    borderRadius: LINE_HEIGHT,
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
  },
})
