import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { fromKilograms } from "@/application/adapters/units"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { summarizeSession } from "@/application/helpers/workouts/sessions/summarize-session"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { useSessionReport } from "@/presentation/hooks/components/use-session-report"
import { Panel } from "@/shared/components/panel"
import { formatDurationFromSeconds } from "@/shared/helpers/dates/format-duration-from-seconds"
import { Stat } from "./stat"

export function Highlights() {
  const {
    theme: { spacing },
  } = useUnistyles()
  const { session, setTypeOptions } = useSessionReport()
  const { unitSystem, units } = useUnitSystem()
  const summary = summarizeSession(session, setTypeOptions)

  const stats = [
    {
      label: "Duração",
      value: formatDurationFromSeconds(summary.durationInSeconds),
    },
    {
      label: "Volume",
      value: `${formatNumber(fromKilograms(summary.volumeInKg, unitSystem))} ${units.weight}`,
    },
    {
      label: "Séries válidas",
      value: `${summary.workingSetsCount} de ${summary.setsCount}`,
    },
    {
      label: "Descanso",
      value: formatDurationFromSeconds(session.totalRestedTimeInSeconds),
    },
  ]

  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[2] }}>
      {stats.map(stat => {
        return (
          <Panel.Root
            key={stat.label}
            padding={spacing[3]}
            style={{ flexGrow: 1, flexBasis: "40%" }}
          >
            <Stat label={stat.label} value={stat.value} isFullWidth />
          </Panel.Root>
        )
      })}
    </View>
  )
}
