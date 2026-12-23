import { CircleCheck } from "lucide-react-native"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { fromKilograms } from "@/application/adapters/units"
import { formatAsFullDate } from "@/application/helpers/dates/format-as-full-date"
import { formatTime } from "@/application/helpers/dates/format-time"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { summarizeSession } from "@/application/helpers/workouts/sessions/summarize-session"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { useSessionReport } from "@/presentation/hooks/components/use-session-report"
import { Panel } from "@/shared/components/panel"
import { Text } from "@/shared/components/text"
import { formatDurationFromSeconds } from "@/shared/helpers/dates/format-duration-from-seconds"
import { Stat } from "./stat"
import { styles } from "./styles"

interface SummaryProps {
  isNew?: boolean
}

export function Summary({ isNew = false }: SummaryProps) {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const { session, setTypeOptions } = useSessionReport()
  const { unitSystem, units } = useUnitSystem()

  const summary = summarizeSession(session, setTypeOptions)
  const finishedAt = new Date(session.completedAt ?? session.startedAt)

  return (
    <Panel.Root>
      <View style={{ gap: spacing[1] }}>
        {isNew && (
          <View style={[styles.row, { gap: spacing[1.5] }]}>
            <CircleCheck
              size={sizes.icon.sm}
              color={colors.tones.success.ink}
            />

            <Text variant="captionStrong" color={colors.tones.success.ink}>
              Treino concluído
            </Text>
          </View>
        )}

        <Text variant="sectionTitle" accessibilityRole="header">
          {session.name}
        </Text>

        <Text variant="sm" tone="muted">
          {formatAsFullDate(finishedAt)} · {formatTime(finishedAt)}
        </Text>
      </View>

      <View style={[styles.grid, { rowGap: spacing[3] }]}>
        <Stat
          label="Duração"
          value={formatDurationFromSeconds(summary.durationInSeconds)}
        />

        <Stat
          label="Volume"
          value={`${formatNumber(fromKilograms(summary.volumeInKg, unitSystem))} ${units.weight}`}
        />

        <Stat
          label="Séries válidas"
          value={`${summary.workingSetsCount} de ${summary.setsCount}`}
        />

        <Stat
          label="Descanso"
          value={formatDurationFromSeconds(session.totalRestedTimeInSeconds)}
        />
      </View>
    </Panel.Root>
  )
}
