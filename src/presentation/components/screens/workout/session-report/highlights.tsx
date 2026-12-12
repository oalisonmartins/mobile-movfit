import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Panel } from "@/presentation/components/shared/panel"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { formatDurationFromSeconds } from "@/utils/dates/format-duration-from-seconds"
import { formatNumber } from "@/utils/numbers/format-number"
import { fromKilograms } from "@/utils/units/from-kilograms"
import { summarizeSession } from "@/utils/workouts/sessions/summarize-session"
import { useSessionReport } from "./context"
import { Stat } from "./stat"

export const Highlights = () => {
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
      {stats.map(stat => (
        <Panel.Root
          key={stat.label}
          padding={spacing[3]}
          style={{ flexGrow: 1, flexBasis: "40%" }}
        >
          <Stat label={stat.label} value={stat.value} isFullWidth />
        </Panel.Root>
      ))}
    </View>
  )
}
