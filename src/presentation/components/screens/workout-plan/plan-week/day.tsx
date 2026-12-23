import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  DAY_WIDTH,
  ROW_MIN_HEIGHT,
  STATUS_ICON_SIZE,
  STATUS_ICON_STROKE_WIDTH,
  TILE_BORDER_WIDTH,
  TILE_SIZE,
} from "@/presentation/constants/workout-plan/plan-week"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, motion, radii, spacing } from "@/shared/theme"

interface DayProps {
  dayLabel: string
  letter: string | null
  name: string
  statusLabel: string | null
  isDone: boolean
  isToday: boolean
  isFirst: boolean
  accessibilityLabel: string
  onPress?: () => void
}

export function Day({
  dayLabel,
  letter,
  name,
  statusLabel,
  isDone,
  isToday,
  isFirst,
  accessibilityLabel,
  onPress,
}: DayProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const accent = colors.area.workout
  const isRest = letter === null
  const statusColor = isDone ? colors.palette.success : colors.text.muted

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? "button" : "text"}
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
      <Text
        variant="micro"
        color={isToday ? accent.accent : colors.text.muted}
        style={styles.day}
      >
        {dayLabel}
      </Text>

      <View
        style={[
          styles.tile,
          isRest
            ? {
                borderWidth: TILE_BORDER_WIDTH,
                borderStyle: "dashed",
                borderColor: colors.surface.border,
              }
            : { backgroundColor: accent.soft },
        ]}
      >
        {!!letter && (
          <Text variant="label" color={accent.accent} style={styles.letter}>
            {letter}
          </Text>
        )}
      </View>

      <Text
        variant={isRest ? "body" : "bodyStrong"}
        tone={isRest ? "muted" : undefined}
        style={styles.name}
        numberOfLines={1}
      >
        {name}
      </Text>

      {!!statusLabel && (
        <View style={styles.status}>
          {isDone && (
            <Icon
              name="check"
              size={STATUS_ICON_SIZE}
              color={statusColor}
              strokeWidth={STATUS_ICON_STROKE_WIDTH}
            />
          )}

          <Text variant="captionStrong" color={statusColor}>
            {statusLabel}
          </Text>
        </View>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
    minHeight: ROW_MIN_HEIGHT,
    paddingVertical: spacing[1],
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  day: {
    width: DAY_WIDTH,
    fontFamily: fonts.extrabold,
  },
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: radii.md,
    alignItems: "center",
    justifyContent: "center",
  },
  letter: {
    fontFamily: fonts.extrabold,
  },
  name: {
    flex: 1,
  },
  status: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
  },
})
