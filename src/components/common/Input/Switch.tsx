import { useEffect, useRef } from "react"
import { Animated, Pressable, StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { sizes } from "@/constants/theme"
import { useReduceMotion } from "@/hooks/use-reduce-motion"

type Props = {
  value: boolean
  onValueChange: (value: boolean) => void
  accessibilityLabel?: string
}

const { width, height, thumb } = sizes.switch
const padding = (height - thumb) / 2

export const Switch = ({ value, onValueChange, accessibilityLabel }: Props) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const progress = useRef(new Animated.Value(value ? 1 : 0)).current

  useEffect(() => {
    Animated.timing(progress, {
      toValue: value ? 1 : 0,
      duration: reduceMotion ? 0 : motion.base,
      useNativeDriver: false,
    }).start()
  }, [value, reduceMotion, progress, motion.base])

  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={accessibilityLabel}
      hitSlop={10}
    >
      <Animated.View
        style={[
          styles.track,
          {
            backgroundColor: progress.interpolate({
              inputRange: [0, 1],
              outputRange: [colors.switch.trackOff, colors.switch.trackOn],
            }),
          },
        ]}
      >
        <Animated.View
          style={[
            styles.thumb,
            {
              backgroundColor: colors.switch.thumb,
              transform: [
                {
                  translateX: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, width - thumb - padding * 2],
                  }),
                },
              ],
            },
          ]}
        />
      </Animated.View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  track: {
    width,
    height,
    padding,
    borderRadius: height / 2,
  },
  thumb: {
    width: thumb,
    height: thumb,
    borderRadius: thumb / 2,
    elevation: 2,
  },
})
