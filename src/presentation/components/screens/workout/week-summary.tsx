import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { sizes, spacing } from "@/constants/theme"
import {
  TITLE_FONT_SIZE,
  TITLE_LETTER_SPACING,
  TITLE_LINE_HEIGHT,
} from "@/constants/workout/week-summary"
import { StreakLine } from "@/presentation/components/screens/workout/streak-line"
import { Icon } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"

interface WeekSummaryProps {
  eyebrow: string
  title?: string
  streakDays?: number
}

export const WeekSummary = ({
  eyebrow,
  title,
  streakDays,
}: WeekSummaryProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const accent = colors.area.workout.accent

  return (
    <View style={styles.container}>
      <View style={styles.eyebrow}>
        <Icon name="dumbbell" size={sizes.icon.sm} color={accent} />

        <Text variant="label" color={accent} numberOfLines={1}>
          {eyebrow}
        </Text>
      </View>

      {!!title && (
        <Text variant="display" style={styles.title} accessibilityRole="header">
          {title}
        </Text>
      )}

      {!(streakDays === undefined) && <StreakLine days={streakDays} />}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[1],
  },
  eyebrow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
  },
  title: {
    fontSize: TITLE_FONT_SIZE,
    lineHeight: TITLE_LINE_HEIGHT,
    letterSpacing: TITLE_LETTER_SPACING,
    fontVariant: ["tabular-nums"],
  },
})
