import { Check } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { formatInTimezone } from "@/application/helpers/dates/format-in-timezone"
import {
  BADGE_SIZE,
  CHECK_SIZE,
  HALO_WIDTH,
} from "@/presentation/constants/workout/session-report"
import { useSessionReport } from "@/presentation/hooks/components/use-session-report"
import { Text } from "@/shared/components/text"
import { capitalize } from "@/shared/helpers/capitalize"
import { radii } from "@/shared/theme"

interface CelebrationProps {
  letter: string | null
  streakDays: number
}

export function Celebration({ letter, streakDays }: CelebrationProps) {
  const {
    theme: { colors, radii, spacing },
  } = useUnistyles()
  const { session } = useSessionReport()
  const celebration = colors.workout.celebration
  const finishedAt = new Date(session.completedAt ?? session.startedAt)
  const details = [
    capitalize(formatInTimezone(finishedAt, "EEEE, d 'de' MMMM")),
    streakDays > 0
      ? `${streakDays} ${streakDays === 1 ? "dia" : "dias"} de sequência`
      : null,
  ]
    .filter(detail => {
      return detail !== null
    })
    .join(" · ")

  return (
    <View style={[styles.container, { gap: spacing[3.5] }]}>
      <View
        style={{
          padding: HALO_WIDTH,
          borderRadius: radii.full,
          backgroundColor: celebration.halo,
        }}
      >
        <View style={styles.badge}>
          <Check size={CHECK_SIZE} color={celebration.icon} strokeWidth={3} />
        </View>
      </View>

      <View style={[styles.texts, { gap: spacing[0.5] }]}>
        <Text variant="overline" tone="success">
          {letter ? `Treino ${letter} concluído` : "Treino concluído"}
        </Text>

        <Text variant="pageTitle" accessibilityRole="header">
          {session.name}
        </Text>

        <Text variant="caption" tone="muted">
          {details}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "center",
    },
    badge: {
      width: BADGE_SIZE,
      height: BADGE_SIZE,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.colors.workout.celebration.background,
      borderRadius: radii.full,
    },
    texts: {
      flex: 1,
    },
  }
})
