import { type ReactNode, useEffect } from "react"
import { View } from "react-native"
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  CORNER_SIZE,
  CORNER_WIDTH,
  CORNERS,
  FRAME_HEIGHT,
  FRAME_SIDE_MARGIN,
  LINE_HEIGHT,
  LINE_INSET,
  LINE_TRAVEL,
  SWEEP_DURATION,
} from "@/presentation/constants/barcode-scanner/scan-frame"
import { BARCODE_SCANNER_COPY } from "@/presentation/copies/screens/barcode-scanner"

interface ScanFrameProps {
  children?: ReactNode
  isScanning: boolean
}

export function ScanFrame({ children, isScanning }: ScanFrameProps) {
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

  const lineStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: progress.value * LINE_TRAVEL }],
    }
  })

  return (
    <View style={styles.container} pointerEvents="box-none">
      <View style={[styles.side, { backgroundColor: scanner.overlay }]} />

      <View
        accessible
        accessibilityLabel={BARCODE_SCANNER_COPY.frameLabel}
        style={styles.frame}
      >
        {CORNERS.map(({ key, ...corner }) => {
          return (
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
          )
        })}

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
