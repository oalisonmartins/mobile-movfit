import { useEffect } from "react"
import { StyleSheet, View } from "react-native"
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated"
import Svg, { Circle } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"
import { BrandMark } from "@/components/common/BrandMark"

const RING_SIZE = 148
const RING_STROKE = 6
const RING_RADIUS = (RING_SIZE - RING_STROKE * 2) / 2 + RING_STROKE / 2
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS
const ARC_LENGTH = RING_CIRCUMFERENCE * 0.66
const SYMBOL_HEIGHT = 52
const ROTATION_DURATION = 1400

export const ProgressRing = () => {
  const {
    theme: { colors, gradients },
  } = useUnistyles()
  const ringColors = colors.onboarding.creating
  const isReducedMotion = useReducedMotion()
  const rotation = useSharedValue(0)

  useEffect(() => {
    if (isReducedMotion) return

    rotation.value = withRepeat(
      withTiming(360, {
        duration: ROTATION_DURATION,
        easing: Easing.linear,
      }),
      -1,
    )

    return () => cancelAnimation(rotation)
  }, [isReducedMotion, rotation])

  const arcStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }))

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.container}
    >
      <Svg width={RING_SIZE} height={RING_SIZE} style={styles.layer}>
        <Circle
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={RING_RADIUS}
          fill="none"
          stroke={ringColors.ringTrack}
          strokeWidth={RING_STROKE}
        />
      </Svg>
      <Animated.View style={[styles.layer, arcStyle]}>
        <Svg width={RING_SIZE} height={RING_SIZE}>
          <Circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={RING_RADIUS}
            fill="none"
            stroke={ringColors.ringArc}
            strokeWidth={RING_STROKE}
            strokeLinecap="round"
            strokeDasharray={`${ARC_LENGTH} ${RING_CIRCUMFERENCE}`}
          />
        </Svg>
      </Animated.View>
      <BrandMark
        variant="symbol"
        height={SYMBOL_HEIGHT}
        gradient={gradients.wordmark}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: RING_SIZE,
    height: RING_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  layer: {
    position: "absolute",
    top: 0,
    left: 0,
  },
})
