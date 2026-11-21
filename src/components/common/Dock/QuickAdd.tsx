import { useState } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import Animated from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { radii } from "@/constants/theme"
import { useReduceMotion } from "@/hooks/use-reduce-motion"
import { PRESS_TRANSITION } from "./constants"
import { useDockMetrics } from "./use-dock-metrics"

const PLUS_ICON_SIZE = 28
const PLUS_STROKE_WIDTH = 2.4

type Props = {
  accessibilityLabel: string
  isExpanded: boolean
  onPress: () => void
}

export const QuickAdd = ({
  accessibilityLabel,
  isExpanded,
  onPress,
}: Props) => {
  const {
    theme: { colors, shadows, sizes, zIndex },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const { bottom, quickAddButtonSize } = useDockMetrics()
  const [isPressed, setIsPressed] = useState(false)
  const scale = isPressed && !reduceMotion ? sizes.dock.pressedScale : 1

  return (
    <View
      style={[
        styles.container,
        { right: sizes.dock.sideGutter, bottom, zIndex: zIndex.dock },
      ]}
    >
      <Animated.View style={[{ transform: [{ scale }] }, PRESS_TRANSITION]}>
        <Pressable
          onPress={onPress}
          onPressIn={() => setIsPressed(true)}
          onPressOut={() => setIsPressed(false)}
          pressRetentionOffset={16}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={{ expanded: isExpanded }}
          style={[
            styles.button,
            shadows.glow,
            {
              width: quickAddButtonSize,
              height: quickAddButtonSize,
              backgroundColor: colors.button.primary.background,
            },
          ]}
        >
          <Icon
            name="plus"
            size={PLUS_ICON_SIZE}
            color={colors.button.primary.text}
            strokeWidth={PLUS_STROKE_WIDTH}
          />
        </Pressable>
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
  },
  button: {
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
})
