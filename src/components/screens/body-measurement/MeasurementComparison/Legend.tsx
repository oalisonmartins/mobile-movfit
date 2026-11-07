import { View } from "react-native"
import type { ToneName } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import type { BodyMeasurementSite } from "@/enums/body-measurement"
import { useMeasurementComparison } from "./context"
import { LegendRow } from "./LegendRow"

type Props = {
  getTone: (input: { site: BodyMeasurementSite; difference: number }) => ToneName
}

export const Legend = ({ getTone }: Props) => {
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
