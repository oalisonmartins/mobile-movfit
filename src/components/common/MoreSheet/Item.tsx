import * as Haptics from "expo-haptics"
import { useState } from "react"
import { Pressable, StyleSheet } from "react-native"
import Animated, {
  interpolate,
  useAnimatedStyle,
} from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { PRESS_TRANSITION } from "@/components/common/Dock/constants"
import { useReduceMotion } from "@/hooks/use-reduce-motion"
import { useMoreSheet } from "./context"
import type { MoreItem } from "./items"

const STAGGER_STEP = 0.08

const ENTER_SPAN = 0.5

const ENTER_OFFSET = 10

const LONG_PRESS_DELAY = 350

type Props = {
  item: MoreItem
  index: number
  count: number
  isActive: boolean
  onPress: () => void
}

export const Item = ({ item, index, count, isActive, onPress }: Props) => {
  const {
    theme: { colors, sizes, radii },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const { progress, setPeekedItem } = useMoreSheet()
  const [isPressed, setIsPressed] = useState(false)

  const Icon = item.icon
  const iconColor = isActive
    ? colors.dock.itemActive.icon
    : colors.dock.item.icon
  const backgroundColor = isActive
    ? colors.dock.itemActive.background
    : colors.dock.item.background
  const scale = isPressed && !reduceMotion ? sizes.dock.pressedScale : 1

  const enterStart = (count - 1 - index) * STAGGER_STEP

  const enterStyle = useAnimatedStyle(() => {
    if (reduceMotion) {
      return { opacity: 1, transform: [{ translateY: 0 }] }
    }

    const range = [enterStart, enterStart + ENTER_SPAN]

    return {
      opacity: interpolate(progress.get(), range, [0, 1], "clamp"),
      transform: [
        {
          translateY: interpolate(
            progress.get(),
            range,
            [ENTER_OFFSET, 0],
            "clamp",
          ),
        },
      ],
    }
  })

  const press = () => {
    Haptics.selectionAsync()
    onPress()
  }

  const peek = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
    setPeekedItem({ label: item.label, index })
  }

  const release = () => {
    setIsPressed(false)
    setPeekedItem(null)
  }

  return (
    <Animated.View style={enterStyle}>
      <Pressable
        onPress={press}
        onPressIn={() => setIsPressed(true)}
        onPressOut={release}
        onLongPress={peek}
        delayLongPress={LONG_PRESS_DELAY}
        pressRetentionOffset={16}
        accessibilityRole="menuitem"
        accessibilityLabel={item.label}
        accessibilityState={{ selected: isActive }}
        style={{ height: sizes.dock.itemHeight }}
      >
        <Animated.View
          style={[
            styles.content,
            {
              borderRadius: radii.full,
              backgroundColor,
              transform: [{ scale }],
            },
            PRESS_TRANSITION,
          ]}
        >
          <Icon
            size={sizes.dock.iconSize}
            color={iconColor}
            strokeWidth={isActive ? 2.4 : 2}
          />
        </Animated.View>
      </Pressable>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
})
