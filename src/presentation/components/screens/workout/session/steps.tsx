import { useEffect } from "react"
import { View } from "react-native"
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import {
  PAST_STEP_OPACITY,
  STEP_GROW_DURATION_IN_MS,
  STEP_MAX_HEIGHT,
  STEP_MIN_HEIGHT,
  STEP_WIDTH,
} from "@/presentation/constants/workout/session/steps"
import { styles } from "./styles"

interface StepsProps {
  values: number[]
  shouldAnimate: boolean
}

function toStepHeight(value: number, values: number[]) {
  const max = Math.max(...values)

  if (max <= 0) {
    return STEP_MAX_HEIGHT / 2
  }

  return Math.max(STEP_MIN_HEIGHT, (value / max) * STEP_MAX_HEIGHT)
}

export function Steps({ values, shouldAnimate }: StepsProps) {
  const {
    theme: { colors, radii, spacing },
  } = useUnistyles()
  const todayHeight = toStepHeight(values.at(-1) ?? 0, values)
  const growth = useSharedValue(shouldAnimate ? 0 : 1)

  useEffect(() => {
    growth.value = shouldAnimate ? 0 : 1
    growth.value = withTiming(1, {
      duration: shouldAnimate ? STEP_GROW_DURATION_IN_MS : 0,
    })
  }, [shouldAnimate, growth])

  const todayStyle = useAnimatedStyle(() => {
    return {
      height: todayHeight * growth.value,
    }
  })

  return (
    <View
      importantForAccessibility="no-hide-descendants"
      style={[styles.steps, { gap: spacing[0.5], height: STEP_MAX_HEIGHT }]}
    >
      {values.slice(0, -1).map((value, index) => {
        return (
          <View
            key={`${String(index)}-${String(value)}`}
            style={{
              width: STEP_WIDTH,
              height: toStepHeight(value, values),
              borderRadius: radii.xs,
              backgroundColor: colors.tones.neutral.dot,
              opacity: PAST_STEP_OPACITY,
            }}
          />
        )
      })}

      <Animated.View
        style={[
          {
            width: STEP_WIDTH,
            borderRadius: radii.xs,
            backgroundColor: colors.tones.brand.dot,
          },
          todayStyle,
        ]}
      />
    </View>
  )
}
