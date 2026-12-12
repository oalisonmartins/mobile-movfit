import { useState } from "react"
import { Pressable } from "react-native"
import Animated from "react-native-reanimated"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  ACTIVE_STROKE_WIDTH,
  IDLE_STROKE_WIDTH,
  LABEL_FONT_SIZE,
  LABEL_LINE_HEIGHT,
  PRESS_TRANSITION,
} from "@/constants/dock"
import { type AreaName, fonts, spacing } from "@/constants/theme"
import { Icon, type IconName } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"
import { useReduceMotion } from "@/presentation/hooks/use-reduce-motion"

interface ItemProps {
  label: string
  icon: IconName
  area: AreaName
  width: number
  isActive: boolean
  onPress: () => void
}

export const Item = ({
  label,
  icon,
  area,
  width,
  isActive,
  onPress,
}: ItemProps) => {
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
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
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
