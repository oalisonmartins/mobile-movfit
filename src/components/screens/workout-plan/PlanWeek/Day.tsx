import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, motion, radii, spacing } from "@/constants/theme"

const ROW_MIN_HEIGHT = 38
const DAY_WIDTH = 30
const TILE_SIZE = 30
const TILE_BORDER_WIDTH = 1.5
const STATUS_ICON_SIZE = 14
const STATUS_ICON_STROKE_WIDTH = 2.4

type Props = {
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

export const Day = ({
  dayLabel,
  letter,
  name,
  statusLabel,
  isDone,
  isToday,
  isFirst,
  accessibilityLabel,
  onPress,
}: Props) => {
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
      style={({ pressed }) => [
        styles.row,
        !isFirst && {
          borderTopWidth: 1,
          borderTopColor: colors.surface.divider,
        },
        pressed && styles.pressed,
      ]}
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
        {letter ? (
          <Text variant="label" color={accent.accent} style={styles.letter}>
            {letter}
          </Text>
        ) : null}
      </View>
      <Text
        variant={isRest ? "body" : "bodyStrong"}
        tone={isRest ? "muted" : undefined}
        style={styles.name}
        numberOfLines={1}
      >
        {name}
      </Text>
      {statusLabel ? (
        <View style={styles.status}>
          {isDone ? (
            <Icon
              name="check"
              size={STATUS_ICON_SIZE}
              color={statusColor}
              strokeWidth={STATUS_ICON_STROKE_WIDTH}
            />
          ) : null}
          <Text variant="captionStrong" color={statusColor}>
            {statusLabel}
          </Text>
        </View>
      ) : null}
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
