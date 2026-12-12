import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import type { ToneName } from "@/constants/theme"
import type { BodyMeasurementSite } from "@/domain/enums/body-measurement"
import { Delta } from "@/presentation/components/shared/delta"
import { Text } from "@/presentation/components/shared/text"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { useMeasurementComparison } from "./context"
import { styles } from "./styles"
import type { MeasurementComparisonSeries } from "./types"

interface LegendRowProps {
  item: MeasurementComparisonSeries
  getTone: (input: {
    site: BodyMeasurementSite
    difference: number
  }) => ToneName
}

export const LegendRow = ({ item, getTone }: LegendRowProps) => {
  const {
    theme: { radii, spacing },
  } = useUnistyles()
  const { emphasizedIndex } = useMeasurementComparison()

  const value = item.values[emphasizedIndex]
  const variation = item.variations[emphasizedIndex]
  const measuredCount = item.values.filter(value => value !== null).length
  const isStartingPoint =
    emphasizedIndex === item.values.findIndex(value => value !== null)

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
          value={variation}
          unit={item.unit}
          tone={getTone({ site: item.site, difference: variation })}
        />
      )}
    </View>
  )
}
