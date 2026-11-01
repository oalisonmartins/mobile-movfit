import { ReactNode } from "react"
import { View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { Chart } from "./Chart"

export type DonutSlice = {
  name: string
  value: number
  color: string
}

type DonutChartProps = {
  data: DonutSlice[]
  accessibilityLabel: string
  children?: ReactNode
}

export const DonutChart = ({ data, accessibilityLabel, children }: DonutChartProps) => {
  const { colors, sizes } = useTheme()
  const { diameter, stroke } = sizes.ring.medium
  const radius = diameter / 2
  const innerRadiusInPercent = ((radius - stroke) / radius) * 100

  return (
    <View style={{ width: diameter, height: diameter }}>
      <Chart
        height={diameter}
        interactive={false}
        accessibilityLabel={accessibilityLabel}
        option={{
          series: [
            {
              type: "pie",
              radius: [`${innerRadiusInPercent}%`, "100%"],
              silent: true,
              padAngle: 2,
              avoidLabelOverlap: false,
              label: { show: false },
              labelLine: { show: false },
              itemStyle: {
                borderRadius: 4,
              },
              emptyCircleStyle: {
                color: colors.progress.ring.track,
              },
              data: data
                .filter(slice => slice.value > 0)
                .map(slice => ({ name: slice.name, value: slice.value, itemStyle: { color: slice.color } })),
            },
          ],
        }}
      />
      <View
        pointerEvents="none"
        style={{ position: "absolute", inset: 0, alignItems: "center", justifyContent: "center" }}
      >
        {children}
      </View>
    </View>
  )
}
