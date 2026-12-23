import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import type { BodyMeasurementSite } from "@/application/adapters/body-measurement"
import { useMeasurementComparison } from "@/presentation/hooks/components/use-measurement-comparison"
import type { ToneName } from "@/shared/theme"
import { LegendRow } from "./legend-row"

interface LegendProps {
  getTone: (input: {
    site: BodyMeasurementSite
    difference: number
  }) => ToneName
}

export function Legend({ getTone }: LegendProps) {
  const {
    theme: { spacing },
  } = useUnistyles()
  const { series } = useMeasurementComparison()

  return (
    <View style={{ gap: spacing[2] }}>
      {series.map(item => {
        return <LegendRow key={item.site} item={item} getTone={getTone} />
      })}
    </View>
  )
}
