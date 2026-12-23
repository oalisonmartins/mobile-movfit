import { useEffect, useRef } from "react"
import { Animated, Pressable } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { useReduceMotion } from "@/shared/hooks/use-reduce-motion"
import { sizes } from "@/shared/theme"

interface SwitchProps {
  isEnabled: boolean
  accessibilityLabel?: string
  onValueChange: (value: boolean) => void
}

const { width, height, thumb } = sizes.switch
const padding = (height - thumb) / 2

export function Switch({
  isEnabled,
  accessibilityLabel,
  onValueChange,
}: SwitchProps) {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const progress = useRef(new Animated.Value(isEnabled ? 1 : 0)).current

  useEffect(() => {
    Animated.timing(progress, {
      toValue: isEnabled ? 1 : 0,
      duration: reduceMotion ? 0 : motion.base,
      useNativeDriver: false,
    }).start()
  }, [isEnabled, reduceMotion, progress, motion.base])

  return (
    <Pressable
      onPress={() => {
        onValueChange(!isEnabled)
      }}
      accessibilityRole="switch"
      accessibilityState={{ checked: isEnabled }}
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

const styles = StyleSheet.create(theme => {
  return {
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
      backgroundColor: theme.colors.switch.thumb,
    },
  }
})
