import { type ReactNode, useEffect, useId } from "react"
import { View } from "react-native"
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from "react-native-reanimated"
import Svg, { Circle, Defs, LinearGradient, Stop } from "react-native-svg"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  EASE_OUT,
  GRADIENT_START_OPACITY,
  TRACK_OPACITY,
} from "@/shared/constants/charts/ring-chart"
import { withAlpha } from "@/shared/helpers/colors/with-alpha"
import { clampProgress } from "@/shared/helpers/numbers/clamp-progress"
import { useReduceMotion } from "@/shared/hooks/use-reduce-motion"

const AnimatedCircle = Animated.createAnimatedComponent(Circle)

interface RingChartProps {
  children?: ReactNode
  progress: number
  size?: "avatar" | "medium" | "large"
  color?: string
  trackColor?: string
}

export function RingChart({
  children,
  progress,
  size = "medium",
  color,
  trackColor,
}: RingChartProps) {
  const {
    theme: { colors, sizes, motion },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const { diameter, stroke } = sizes.ring[size]
  const value = clampProgress(progress)
  const gradientId = `ring-gradient-${useId().replace(/[^a-zA-Z0-9]/g, "")}`

  const ringColor = color ?? colors.progress.ring.default
  const radius = (diameter - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const center = diameter / 2

  const animatedProgress = useSharedValue(reduceMotion ? value : 0)

  useEffect(() => {
    animatedProgress.set(
      reduceMotion
        ? value
        : withTiming(value, { duration: motion.ring, easing: EASE_OUT }),
    )
  }, [value, reduceMotion, motion.ring, animatedProgress])

  const arcProps = useAnimatedProps(() => {
    return {
      strokeDashoffset: circumference * (1 - animatedProgress.get()),
      strokeOpacity: animatedProgress.get() > 0 ? 1 : 0,
    }
  })

  return (
    <View
      style={{ width: diameter, height: diameter }}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`${Math.round(value * 100)}% concluído`}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}
    >
      <Svg
        width={diameter}
        height={diameter}
        style={{ transform: [{ rotate: "-90deg" }] }}
      >
        <Defs>
          <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <Stop
              offset="0"
              stopColor={ringColor}
              stopOpacity={GRADIENT_START_OPACITY}
            />

            <Stop offset="1" stopColor={ringColor} stopOpacity={1} />
          </LinearGradient>
        </Defs>

        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={trackColor ?? withAlpha(ringColor, TRACK_OPACITY)}
          strokeWidth={stroke}
        />

        <AnimatedCircle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          animatedProps={arcProps}
        />
      </Svg>

      <View pointerEvents="none" style={styles.content}>
        {children}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  content: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
  },
})
