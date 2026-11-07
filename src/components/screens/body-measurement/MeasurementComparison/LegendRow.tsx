import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Delta } from "@/components/common/Delta"
import { Text } from "@/components/common/Text"
import type { ToneName } from "@/constants/theme"
import type { BodyMeasurementSite } from "@/enums/body-measurement"
import { formatCm } from "@/utils/numbers/format-cm"
import { useMeasurementComparison } from "./context"
import { styles } from "./styles"
import type { MeasurementComparisonSeries } from "./types"

type Props = {
  item: MeasurementComparisonSeries
  getTone: (input: { site: BodyMeasurementSite; difference: number }) => ToneName
}

export const LegendRow = ({ item, getTone }: Props) => {
  const {
    theme: { radii, spacing },
  } = useUnistyles()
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
