import { useState } from "react"
import { Pressable } from "react-native"
import Animated from "react-native-reanimated"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import {
  ACTIVE_STROKE_WIDTH,
  IDLE_STROKE_WIDTH,
  LABEL_FONT_SIZE,
  LABEL_LINE_HEIGHT,
  PRESS_TRANSITION,
} from "@/shared/constants/dock"
import { useReduceMotion } from "@/shared/hooks/use-reduce-motion"
import { fonts, spacing } from "@/shared/theme"
import type { AreaName } from "@/shared/types/components/area-glow"
import type { IconName } from "@/shared/types/icon"

interface ItemProps {
  label: string
  icon: IconName
  area: AreaName
  width: number
  isActive: boolean
  onPress: () => void
}

export function Item({
  label,
  icon,
  area,
  width,
  isActive,
  onPress,
}: ItemProps) {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const [isPressed, setIsPressed] = useState(false)

  const contentColor = isActive
    ? colors.area[area].accent
    : colors.dock.item.icon
  const scale = isPressed && !reduceMotion ? sizes.dock.pressedScale : 1

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => {
        setIsPressed(true)
      }}
      onPressOut={() => {
        setIsPressed(false)
      }}
      pressRetentionOffset={16}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: isActive }}
      style={{ width, height: sizes.dock.itemHeight }}
    >
      <Animated.View
        style={[styles.content, { transform: [{ scale }] }, PRESS_TRANSITION]}
      >
        <Icon
          name={icon}
          size={sizes.dock.iconSize}
          color={contentColor}
          strokeWidth={isActive ? ACTIVE_STROKE_WIDTH : IDLE_STROKE_WIDTH}
        />

        <Text
          variant="micro"
          color={contentColor}
          numberOfLines={1}
          maxFontSizeMultiplier={1.1}
          style={styles.label}
        >
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[0.5] + 1,
  },
  label: {
    fontSize: LABEL_FONT_SIZE,
    lineHeight: LABEL_LINE_HEIGHT,
    fontFamily: fonts.bold,
  },
})
