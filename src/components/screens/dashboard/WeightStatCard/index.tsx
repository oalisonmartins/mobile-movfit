import { router } from "expo-router"
import { useUnistyles } from "react-native-unistyles"
import { StatCard } from "@/components/common/StatCard"
import { DEFAULT_UNIT_SYSTEM, UNIT_LABELS } from "@/constants/units"
import { useWeightEvolution } from "@/hooks/queries/weight/use-weight-evolution"
import { getLast30DaysRange } from "@/utils/dates/get-last-30-days-range"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { formatSigned } from "@/utils/numbers/format-signed"

export const WeightStatCard = () => {
  const {
    theme: { colors },
  } = useUnistyles()

  const month = getLast30DaysRange(nowInTimezone())

  const { data: weightEvolution } = useWeightEvolution(month.start, month.end)

  const weightHistory = weightEvolution?.history ?? []
  const weightSummary = weightEvolution?.summary
  const weightUnit =
    UNIT_LABELS[weightEvolution?.unitSystem ?? DEFAULT_UNIT_SYSTEM].weight

  return (
    <StatCard.Root onPress={() => router.navigate("/progress")}>
      <StatCard.Header label="Peso · 30 dias" />

      <StatCard.Value
        value={
          weightSummary ? formatDecimal(weightSummary.currentWeight, 1) : "—"
        }
        unit={weightSummary ? weightUnit : undefined}
      />

      <StatCard.Footer>
        <StatCard.Description>
          {weightSummary
            ? `Variação ${formatSigned(weightSummary.difference, weightUnit)}`
            : "Registre seu peso"}
        </StatCard.Description>
        <StatCard.Trend
          data={weightHistory.map(entry => entry.weight)}
          color={colors.statCard.spark.weight}
        />
      </StatCard.Footer>
    </StatCard.Root>
  )
}
