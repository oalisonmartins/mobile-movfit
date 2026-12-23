import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import type { BodyMeasurementSite } from "@/application/adapters/body-measurement"
import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import { useMeasurementComparison } from "@/presentation/hooks/components/use-measurement-comparison"
import { Delta } from "@/shared/components/delta"
import { Text } from "@/shared/components/text"
import type { ToneName } from "@/shared/theme"
import { styles } from "./styles"
import type { MeasurementComparisonSeries } from "./types"

interface LegendRowProps {
  item: MeasurementComparisonSeries
  getTone: (input: {
    site: BodyMeasurementSite
    difference: number
  }) => ToneName
}

export function LegendRow({ item, getTone }: LegendRowProps) {
  const {
    theme: { radii, spacing },
  } = useUnistyles()
  const { emphasizedIndex } = useMeasurementComparison()

  const value = item.values[emphasizedIndex]
  const variation = item.variations[emphasizedIndex]
  const measuredCount = item.values.filter(value => {
    return value !== null
  }).length
  const isStartingPoint =
    emphasizedIndex ===
    item.values.findIndex(value => {
      return value !== null
    })

  return (
    <View style={[styles.row, { gap: spacing[2] }]}>
      <View
        style={[
          styles.dot,
          { backgroundColor: item.color, borderRadius: radii.full },
        ]}
      />

      <Text variant="bodyStrong" numberOfLines={1} style={styles.label}>
        {item.label}
      </Text>

      <Text variant="caption" tone="muted" style={styles.value}>
        {value === null ? "—" : `${formatDecimal(value, 1)} ${item.unit}`}
      </Text>

      {variation === null ? (
        <Text variant="caption" tone="muted">
          Sem medida
        </Text>
      ) : isStartingPoint ? (
        <Text variant="caption" tone="muted">
          {measuredCount > 1 ? "Ponto de partida" : "1 medição"}
        </Text>
      ) : (
        <Delta
          formatDecimal={formatDecimal}
          value={variation}
          unit={item.unit}
          tone={getTone({ site: item.site, difference: variation })}
        />
      )}
    </View>
  )
}
