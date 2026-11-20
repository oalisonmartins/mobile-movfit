import { useEffect } from "react"
import { View } from "react-native"
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { BrandMark } from "@/components/common/BrandMark"
import { useReduceMotion } from "@/hooks/use-reduce-motion"

const MIN_OPACITY = 0.34
const MIN_SCALE = 0.9
const MARK_HEIGHT = 40

export const LoadingIndicator = () => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const pulse = useSharedValue(1)

  useEffect(() => {
    if (reduceMotion) return

    pulse.set(
      withRepeat(
        withTiming(0, {
          duration: motion.shimmer / 2,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true,
      ),
    )
  }, [reduceMotion, motion.shimmer, pulse])

  const markStyle = useAnimatedStyle(() => ({
    opacity: MIN_OPACITY + (1 - MIN_OPACITY) * pulse.get(),
    transform: [{ scale: MIN_SCALE + (1 - MIN_SCALE) * pulse.get() }],
  }))

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel="Carregando"
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.surface.background,
      }}
    >
      <Animated.View style={markStyle}>
        <BrandMark
          height={MARK_HEIGHT}
          color={colors.status.activityIndicator}
        />
      </Animated.View>
    </View>
  )
}
