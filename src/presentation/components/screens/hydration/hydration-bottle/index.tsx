import { useEffect } from "react"
import { View } from "react-native"
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { BOTTLE_GOAL_LEVEL } from "@/presentation/constants/hydration"
import {
  BOTTLE_BORDER_WIDTH,
  BOTTLE_BOTTOM_RADIUS,
  BOTTLE_HEIGHT,
  BOTTLE_TOP_RADIUS,
  BOTTLE_WIDTH,
  CAP_HEIGHT,
  CAP_OFFSET,
  CAP_RADIUS,
  CAP_WIDTH,
  GOAL_LINE_WIDTH,
} from "@/presentation/constants/hydration/hydration-bottle"
import { motion } from "@/shared/theme"
import { Wave } from "./wave"

interface HydrationBottleProps {
  fillRatio: number
  accessibilityLabel: string
}

export function HydrationBottle({
  fillRatio,
  accessibilityLabel,
}: HydrationBottleProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { bottle } = colors.hydration
  const fillHeight = useSharedValue(0)

  useEffect(() => {
    fillHeight.value = withTiming(fillRatio * BOTTLE_HEIGHT, {
      duration: motion.chart,
    })
  }, [fillHeight, fillRatio])

  const fillStyle = useAnimatedStyle(() => {
    return { height: fillHeight.value }
  })

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.bottle,
        { backgroundColor: bottle.background, borderColor: bottle.border },
      ]}
    >
      <View style={[styles.cap, { backgroundColor: bottle.cap }]} />

      <Animated.View
        style={[styles.fill, { backgroundColor: bottle.fill }, fillStyle]}
      >
        {fillRatio > 0 && <Wave width={BOTTLE_WIDTH} color={bottle.fill} />}
      </Animated.View>

      <View style={[styles.goalLine, { borderColor: bottle.goalLine }]} />
    </View>
  )
}

const styles = StyleSheet.create({
  bottle: {
    width: BOTTLE_WIDTH,
    height: BOTTLE_HEIGHT,
    borderTopLeftRadius: BOTTLE_TOP_RADIUS,
    borderTopRightRadius: BOTTLE_TOP_RADIUS,
    borderBottomLeftRadius: BOTTLE_BOTTOM_RADIUS,
    borderBottomRightRadius: BOTTLE_BOTTOM_RADIUS,
    borderWidth: BOTTLE_BORDER_WIDTH,
    overflow: "hidden",
    flexShrink: 0,
  },
  cap: {
    position: "absolute",
    top: -CAP_OFFSET,
    left: (BOTTLE_WIDTH - CAP_WIDTH) / 2 - BOTTLE_BORDER_WIDTH,
    width: CAP_WIDTH,
    height: CAP_HEIGHT,
    borderRadius: CAP_RADIUS,
  },
  fill: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  goalLine: {
    position: "absolute",
    left: 0,
    right: 0,
    top: BOTTLE_HEIGHT * (1 - BOTTLE_GOAL_LEVEL),
    borderTopWidth: GOAL_LINE_WIDTH,
    borderStyle: "dashed",
  },
})
