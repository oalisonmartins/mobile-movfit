import { LucideIcon } from "lucide-react-native"
import { useState } from "react"
import { Pressable, StyleSheet } from "react-native"
import Animated from "react-native-reanimated"
import { useTheme } from "@/contexts/theme"
import { PRESS_TRANSITION } from "./constants"

interface ItemProps {
  label: string
  icon: LucideIcon
  width: number
  isActive: boolean
  onPress: () => void
}

export const Item = ({ label, icon: Icon, width, isActive, onPress }: ItemProps) => {
  const { colors, sizes, reduceMotion } = useTheme()
  const [isPressed, setIsPressed] = useState(false)

  const iconColor = isActive ? colors.dock.itemActive.icon : colors.dock.item.icon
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
      <Animated.View style={[styles.content, { transform: [{ scale }] }, PRESS_TRANSITION]}>
        <Icon size={sizes.dock.iconSize} color={iconColor} strokeWidth={isActive ? 2.4 : 2} />
      </Animated.View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
})
