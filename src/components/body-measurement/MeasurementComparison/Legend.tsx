import { StyleSheet, View } from "react-native"
import { Delta } from "@/components/Delta"
import { Text } from "@/components/Text"
import type { ToneName } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import type { BodyMeasurementSite } from "@/enums/body-measurement"
import { formatCm } from "@/utils/numbers/format-cm"
import { useMeasurementComparison } from "./context"
import type { MeasurementComparisonSeries } from "./types"

const DOT_SIZE = 10

interface LegendProps {
  getTone: (input: { site: BodyMeasurementSite; difference: number }) => ToneName
}

interface LegendRowProps extends LegendProps {
  item: MeasurementComparisonSeries
}

const LegendRow = ({ item, getTone }: LegendRowProps) => {
  const { radii, spacing } = useTheme()
  const { emphasizedIndex } = useMeasurementComparison()

  const valueInCm = item.valuesInCm[emphasizedIndex]
  const variationInCm = item.variationsInCm[emphasizedIndex]
  const measuredCount = item.valuesInCm.filter(value => value !== null).length
  const isStartingPoint = emphasizedIndex === item.valuesInCm.findIndex(value => value !== null)

  return (
    <View style={[styles.row, { gap: spacing[2] }]}>
      <View style={[styles.dot, { backgroundColor: item.color, borderRadius: radii.full }]} />
      <Text variant="bodyStrong" numberOfLines={1} style={styles.label}>
        {item.label}
      </Text>
      <Text variant="caption" tone="muted" style={styles.value}>
        {valueInCm === null ? "—" : formatCm(valueInCm)}
      </Text>
      {variationInCm === null ? (
        <Text variant="caption" tone="muted">
          Sem medida
        </Text>
      ) : isStartingPoint ? (
        <Text variant="caption" tone="muted">
          {measuredCount > 1 ? "Ponto de partida" : "1 medição"}
        </Text>
      ) : (
        <Delta value={variationInCm} unit="cm" tone={getTone({ site: item.site, difference: variationInCm })} />
      )}
    </View>
  )
}

export const Legend = ({ getTone }: LegendProps) => {
  const { spacing } = useTheme()
  const { series } = useMeasurementComparison()

  return (
    <View style={{ gap: spacing[2] }}>
      {series.map(item => (
        <LegendRow key={item.site} item={item} getTone={getTone} />
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
  },
  label: {
    flexShrink: 1,
  },
  value: {
    flexGrow: 1,
    fontVariant: ["tabular-nums"],
  },
})
