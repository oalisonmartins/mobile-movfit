import { Check } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { capitalize } from "@/utils/capitalize"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { useSessionReport } from "./context"

const BADGE_SIZE = 56
const HALO_WIDTH = 6
const CHECK_SIZE = 28

type Props = {
  letter: string | null
  streakDays: number
}

export const Celebration = ({ letter, streakDays }: Props) => {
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
    .filter(detail => detail !== null)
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
        <View
          style={[
            styles.badge,
            {
              borderRadius: radii.full,
              backgroundColor: celebration.background,
            },
          ]}
        >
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

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  badge: {
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    flex: 1,
  },
})
