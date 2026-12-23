import { useState } from "react"
import { Pressable, View } from "react-native"
import Animated from "react-native-reanimated"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Icon } from "@/shared/components/icon"
import {
  PLUS_ICON_SIZE,
  PLUS_STROKE_WIDTH,
  PRESS_TRANSITION,
} from "@/shared/constants/dock"
import { useDockMetrics } from "@/shared/hooks/components/use-dock-metrics"
import { useReduceMotion } from "@/shared/hooks/use-reduce-motion"
import { radii, sizes, zIndex } from "@/shared/theme"

interface QuickAddProps {
  accessibilityLabel: string
  isExpanded: boolean
  onPress: () => void
}

export function QuickAdd({
  accessibilityLabel,
  isExpanded,
  onPress,
}: QuickAddProps) {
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
          onPressIn={() => {
            setIsPressed(true)
          }}
          onPressOut={() => {
            setIsPressed(false)
          }}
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
