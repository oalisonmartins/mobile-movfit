import { CircleCheck } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { Panel } from "@/components/Panel"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"
import { formatAsFullDate } from "@/utils/dates/format-as-full-date"
import { formatDurationFromSeconds } from "@/utils/dates/format-duration-from-seconds"
import { formatTime } from "@/utils/dates/format-time"
import { formatNumber } from "@/utils/numbers/format-number"
import { summarizeSession } from "@/utils/workouts/sessions/summarize-session"
import { useSessionReport } from "./context"

interface SummaryProps {
  isNew?: boolean
}

interface StatProps {
  label: string
  value: string
}

const Stat = ({ label, value }: StatProps) => {
  const { spacing } = useTheme()

  return (
    <View accessible accessibilityLabel={`${label}: ${value}`} style={[styles.stat, { gap: spacing[0.5] }]}>
      <Text variant="caption" tone="muted">
        {label}
      </Text>
      <Text variant="sectionTitle" style={styles.value}>
        {value}
      </Text>
    </View>
  )
}

export const Summary = ({ isNew = false }: SummaryProps) => {
  const { colors, sizes, spacing } = useTheme()
  const { session, setTypeOptions } = useSessionReport()

  const summary = summarizeSession(session, setTypeOptions)
  const finishedAt = new Date(session.completedAt ?? session.startedAt)

  return (
    <Panel.Root>
      <View style={{ gap: spacing[1] }}>
        {isNew ? (
          <View style={[styles.row, { gap: spacing[1.5] }]}>
            <CircleCheck size={sizes.icon.sm} color={colors.tones.success.ink} />
            <Text variant="captionStrong" color={colors.tones.success.ink}>
              Treino concluído
            </Text>
          </View>
        ) : null}
        <Text variant="sectionTitle" accessibilityRole="header">
          {session.name}
        </Text>
        <Text variant="sm" tone="muted">
          {formatAsFullDate(finishedAt)} · {formatTime(finishedAt)}
        </Text>
      </View>

      <View style={[styles.grid, { rowGap: spacing[3] }]}>
        <Stat label="Duração" value={formatDurationFromSeconds(summary.durationInSeconds)} />
        <Stat label="Volume" value={`${formatNumber(summary.volumeInKg)} kg`} />
        <Stat label="Séries válidas" value={`${summary.workingSetsCount} de ${summary.setsCount}`} />
        <Stat label="Descanso" value={formatDurationFromSeconds(session.totalRestedTimeInSeconds)} />
      </View>
    </Panel.Root>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  stat: {
    width: "50%",
  },
  value: {
    fontVariant: ["tabular-nums"],
  },
})
