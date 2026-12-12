import { useEffect, useRef } from "react"
import { Animated, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { useReduceMotion } from "@/presentation/hooks/use-reduce-motion"
import { clampProgress } from "@/utils/numbers/clamp-progress"

interface ProgressTrackProps {
  value: number
  color?: string
  trackColor?: string
  height?: number
}

export const ProgressTrack = ({
  value,
  color,
  trackColor,
  height,
}: ProgressTrackProps) => {
  const {
    theme: { colors, motion, sizes },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const h = height ?? sizes.progress.height
  const w = useRef(new Animated.Value(clampProgress(value))).current
  useEffect(() => {
    Animated.timing(w, {
      toValue: clampProgress(value),
      duration: reduceMotion ? 0 : motion.progress,
      useNativeDriver: false,
    }).start()
  }, [value, reduceMotion, w, motion.progress])
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{
        min: 0,
        max: 100,
        now: Math.round(clampProgress(value) * 100),
      }}
      style={{
        height: h,
        borderRadius: h / 2,
        backgroundColor: trackColor ?? colors.progress.track,
        overflow: "hidden",
      }}
    >
      <Animated.View
        style={{
          height: "100%",
          borderRadius: h / 2,
          backgroundColor: color ?? colors.progress.fill,
          width: w.interpolate({
            inputRange: [0, 1],
            outputRange: ["0%", "100%"],
          }),
        }}
      />
    </View>
  )
}
