import { ChevronRight } from "lucide-react-native"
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

  const { tile } = colors.moreSheet
  const Icon = item.icon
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
            gap: spacing[2.5],
            padding: spacing[3.5],
            borderRadius: radii.tile,
            borderColor: tile.border,
            backgroundColor: tile.background,
            transform: [{ scale }],
          },
          PRESS_TRANSITION,
        ]}
      >
        <View style={styles.top}>
          <View style={[styles.iconBox, { borderRadius: radii.lg, backgroundColor: tile.iconBackground }]}>
            <Icon size={sizes.icon.md} color={tile.icon} />
          </View>
          <ChevronRight size={sizes.icon.sm} color={tile.chevron} />
        </View>

        <Text variant="bodyStrong" color={tile.label} numberOfLines={1} style={styles.label}>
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
    borderWidth: 1,
  },
  top: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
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
