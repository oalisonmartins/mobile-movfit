import { LinearGradient } from "expo-linear-gradient"
import { useEffect, useRef } from "react"
import {
  Animated,
  type DimensionValue,
  Easing,
  type StyleProp,
  View,
  type ViewStyle,
} from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { SHIMMER_WIDTH } from "@/shared/constants/feedback"
import { useReduceMotion } from "@/shared/hooks/use-reduce-motion"

interface SkeletonProps {
  width?: DimensionValue
  height?: number
  radius?: number
  style?: StyleProp<ViewStyle>
}

export function Skeleton({
  width = "100%",
  height,
  radius,
  style,
}: SkeletonProps) {
  const {
    theme: { colors, motion, radii, sizes },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const shimmerProgress = useRef(new Animated.Value(0)).current

  useEffect(() => {
    if (reduceMotion) {
      return
    }

    const loop = Animated.loop(
      Animated.timing(shimmerProgress, {
        toValue: 1,
        duration: motion.shimmer,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    )
    loop.start()

    return () => {
      loop.stop()
    }
  }, [reduceMotion, shimmerProgress, motion.shimmer])

  const translateX = shimmerProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [-SHIMMER_WIDTH, SHIMMER_WIDTH],
  })
  const skeletonColors = colors.skeleton

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        {
          width,
          height: height ?? sizes.skeleton.line,
          borderRadius: radius ?? radii.md,
          backgroundColor: skeletonColors.base,
          overflow: "hidden",
        },
        style,
      ]}
    >
      {!reduceMotion && (
        <Animated.View
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            transform: [{ translateX }],
          }}
        >
          <LinearGradient
            colors={[
              skeletonColors.base,
              skeletonColors.highlight,
              skeletonColors.base,
            ]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={{ flex: 1, width: SHIMMER_WIDTH }}
          />
        </Animated.View>
      )}
    </View>
  )
}
