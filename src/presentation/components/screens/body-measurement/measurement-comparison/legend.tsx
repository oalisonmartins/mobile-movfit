import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import type { ToneName } from "@/constants/theme"
import type { BodyMeasurementSite } from "@/domain/enums/body-measurement"
import { useMeasurementComparison } from "./context"
import { LegendRow } from "./legend-row"

interface LegendProps {
  getTone: (input: {
    site: BodyMeasurementSite
    difference: number
  }) => ToneName
}

export const Legend = ({ getTone }: LegendProps) => {
  const {
    theme: { spacing },
  } = useUnistyles()
  const { series } = useMeasurementComparison()

  return (
    <View style={{ gap: spacing[2] }}>
      {series.map(item => (
        <LegendRow key={item.site} item={item} getTone={getTone} />
      ))}
    </View>
  )
}
