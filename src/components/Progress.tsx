import { useEffect, useRef } from "react"
import { Animated, View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { clampProgress } from "@/utils/numbers/clamp-progress"
import { formatNumber } from "@/utils/numbers/format-number"
import { Text } from "./Text"

export function ProgressTrack({ value, color, height }: { value: number; color?: string; height?: number }) {
  const { colors, reduceMotion, motion, sizes } = useTheme()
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
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clampProgress(value) * 100) }}
      style={{ height: h, borderRadius: h / 2, backgroundColor: colors.progress.track, overflow: "hidden" }}
    >
      <Animated.View
        style={{
          height: "100%",
          borderRadius: h / 2,
          backgroundColor: color ?? colors.progress.fill,
          width: w.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }),
        }}
      />
    </View>
  )
}

export function MacroBar({
  label,
  value,
  goal,
  unit,
  color,
}: {
  label: string
  value: number
  goal: number
  unit: string
  color: string
}) {
  const { fonts, spacing } = useTheme()

  return (
    <View style={{ gap: spacing[1.5] }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Text variant="label" tone="secondary">
          {label}
        </Text>
        <Text variant="sm" tone="muted">
          <Text variant="sm" style={{ fontFamily: fonts.extrabold }}>
            {formatNumber(value)}
          </Text>{" "}
          / {formatNumber(goal)} {unit}
        </Text>
      </View>
      <ProgressTrack value={goal > 0 ? value / goal : 0} color={color} />
    </View>
  )
}
