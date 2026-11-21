import { useState } from "react"
import { Pressable, StyleSheet } from "react-native"
import Animated from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { Icon, type IconName } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { type AreaName, fonts, spacing } from "@/constants/theme"
import { useReduceMotion } from "@/hooks/use-reduce-motion"
import { PRESS_TRANSITION } from "./constants"

const LABEL_FONT_SIZE = 10.5
const LABEL_LINE_HEIGHT = 12
const ACTIVE_STROKE_WIDTH = 2.2
const IDLE_STROKE_WIDTH = 1.8

type Props = {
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
}: Props) => {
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
