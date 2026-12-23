import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  DATE_WIDTH,
  DAY_FONT_SIZE,
  ROW_MIN_HEIGHT,
} from "@/presentation/constants/workout-history/session-list"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, motion, sizes, spacing } from "@/shared/theme"

interface RowProps {
  dayNumber: string
  weekDay: string
  name: string
  meta: string
  accessibilityLabel: string
  isFirst: boolean
  onPress: () => void
}

export function Row({
  dayNumber,
  weekDay,
  name,
  meta,
  accessibilityLabel,
  isFirst,
  onPress,
}: RowProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => {
        return [
          styles.row,
          !isFirst && {
            borderTopWidth: 1,
            borderTopColor: colors.surface.divider,
          },
          pressed && styles.pressed,
        ]
      }}
    >
      <View style={styles.date}>
        <Text style={styles.day}>{dayNumber}</Text>

        <Text variant="micro" tone="muted">
          {weekDay}
        </Text>
      </View>

      <View style={styles.texts}>
        <Text variant="bodyStrong" numberOfLines={1}>
          {name}
        </Text>

        <Text variant="caption" tone="muted">
          {meta}
        </Text>
      </View>

      <Icon
        name="chevronRight"
        size={sizes.icon.md}
        color={colors.text.muted}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    minHeight: ROW_MIN_HEIGHT,
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  date: {
    width: DATE_WIDTH,
    alignItems: "center",
  },
  day: {
    fontFamily: fonts.extrabold,
    fontSize: DAY_FONT_SIZE,
    lineHeight: DAY_FONT_SIZE + spacing[1],
  },
  texts: {
    flex: 1,
  },
})
