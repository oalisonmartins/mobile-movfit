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
import { useReduceMotion } from "@/hooks/use-reduce-motion"

type Props = {
  width?: DimensionValue
  height?: number
  radius?: number
  style?: StyleProp<ViewStyle>
}

export const Skeleton = ({ width = "100%", height, radius, style }: Props) => {
  const {
    theme: { colors, motion, radii, sizes },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const x = useRef(new Animated.Value(0)).current
  useEffect(() => {
    if (reduceMotion) return
    const loop = Animated.loop(
      Animated.timing(x, {
        toValue: 1,
        duration: motion.shimmer,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    )
    loop.start()
    return () => loop.stop()
  }, [reduceMotion, x, motion.shimmer])
  const translateX = x.interpolate({
    inputRange: [0, 1],
    outputRange: [-300, 300],
  })
  const s = colors.skeleton
  return (
    <View
      accessibilityLabel="Carregando"
      style={[
        {
          width,
          height: height ?? sizes.skeleton.line,
          borderRadius: radius ?? radii.sm,
          backgroundColor: s.base,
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
            colors={[s.base, s.highlight, s.base]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={{ flex: 1, width: 300 }}
          />
        </Animated.View>
      )}
    </View>
  )
}
