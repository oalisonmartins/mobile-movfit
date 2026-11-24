import { useEffect } from "react"
import { StyleSheet, View } from "react-native"
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { motion } from "@/constants/theme"
import { BOTTLE_GOAL_LEVEL } from "@/utils/hydration/get-bottle-fill-ratio"
import { Wave } from "./Wave"

const BOTTLE_WIDTH = 132
const BOTTLE_HEIGHT = 300
const BOTTLE_TOP_RADIUS = 44
const BOTTLE_BOTTOM_RADIUS = 36
const BOTTLE_BORDER_WIDTH = 2
const CAP_WIDTH = 44
const CAP_HEIGHT = 22
const CAP_RADIUS = 8
const CAP_OFFSET = 8
const GOAL_LINE_WIDTH = 1.5

type Props = {
  fillRatio: number
  accessibilityLabel: string
}

export const HydrationBottle = ({ fillRatio, accessibilityLabel }: Props) => {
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

  const fillStyle = useAnimatedStyle(() => ({ height: fillHeight.value }))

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
        {fillRatio > 0 ? (
          <Wave width={BOTTLE_WIDTH} color={bottle.fill} />
        ) : null}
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
