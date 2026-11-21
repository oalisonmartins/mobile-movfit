import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { StreakLine } from "@/components/screens/workout/StreakLine"
import { sizes, spacing } from "@/constants/theme"

const TITLE_FONT_SIZE = 28
const TITLE_LINE_HEIGHT = 32
const TITLE_LETTER_SPACING = -0.6

type Props = {
  eyebrow: string
  title?: string
  streakDays?: number
}

export const WeekSummary = ({ eyebrow, title, streakDays }: Props) => {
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
      {title ? (
        <Text variant="display" style={styles.title} accessibilityRole="header">
          {title}
        </Text>
      ) : null}
      {streakDays === undefined ? null : <StreakLine days={streakDays} />}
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
