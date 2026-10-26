import { useState } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import Animated, { cubicBezier } from "react-native-reanimated"
import { useTheme } from "@/contexts/theme"
import { Text } from "../Text"
import type { MoreItem } from "./items"

const PRESS_TRANSITION = {
  transitionProperty: "transform",
  transitionDuration: "120ms",
  transitionTimingFunction: cubicBezier(0.23, 1, 0.32, 1),
} as const

type TileProps = {
  item: MoreItem
  onPress: () => void
}

export const Tile = ({ item, onPress }: TileProps) => {
  const { colors, radii, spacing, sizes, motion, reduceMotion } = useTheme()
  const [pressed, setPressed] = useState(false)

  const { tile, items } = colors.moreSheet
  const tone = items[item.key]
  const Icon = item.icon
  const labelColor = item.key === "logout" ? items.logout.label : tile.label
  const scale = pressed && !reduceMotion ? motion.pressedScale : 1

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      pressRetentionOffset={16}
      accessibilityRole="button"
      accessibilityLabel={item.label}
      style={styles.pressable}
    >
      <Animated.View
        style={[
          styles.container,
          {
            minHeight: sizes.button.lg + spacing[3],
            gap: spacing[3],
            padding: spacing[3],
            borderRadius: radii.xl,
            borderColor: tile.border,
            backgroundColor: tile.background,
            transform: [{ scale }],
          },
          PRESS_TRANSITION,
        ]}
      >
        <View style={[styles.iconBox, { borderRadius: radii.lg, backgroundColor: tone.background }]}>
          <Icon size={sizes.icon.lg - 2} color={tone.icon} />
        </View>

        <Text variant="bodyStrong" color={labelColor} numberOfLines={1} style={styles.label}>
          {item.label}
        </Text>
      </Animated.View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
  },
  iconBox: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    flexShrink: 1,
  },
})
