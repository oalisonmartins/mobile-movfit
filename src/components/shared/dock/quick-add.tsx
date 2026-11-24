import { useState } from "react"
import { Pressable, View } from "react-native"
import Animated from "react-native-reanimated"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/shared/icon"
import {
  PLUS_ICON_SIZE,
  PLUS_STROKE_WIDTH,
  PRESS_TRANSITION,
} from "@/constants/dock"
import { radii, sizes, zIndex } from "@/constants/theme"
import { useReduceMotion } from "@/hooks/use-reduce-motion"
import { useDockMetrics } from "./use-dock-metrics"

interface QuickAddProps {
  accessibilityLabel: string
  isExpanded: boolean
  onPress: () => void
}

export const QuickAdd = ({
  accessibilityLabel,
  isExpanded,
  onPress,
}: QuickAddProps) => {
  const {
    theme: { colors, shadows, sizes },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const { bottom, quickAddButtonSize } = useDockMetrics()
  const [isPressed, setIsPressed] = useState(false)
  const scale = isPressed && !reduceMotion ? sizes.dock.pressedScale : 1

  return (
    <View style={[styles.container, { bottom }]}>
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
    right: sizes.dock.sideGutter,
    zIndex: zIndex.dock,
  },
  button: {
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
})
