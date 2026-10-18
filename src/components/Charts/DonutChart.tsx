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
  const { diameter } = sizes.donut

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
              // Folga no raio externo: com 100% as bordas arredondadas são cortadas pelo viewport do SVG.
              radius: ["68%", "96%"],
              silent: true,
              padAngle: 2,
              avoidLabelOverlap: false,
              label: { show: false },
              labelLine: { show: false },
              itemStyle: { borderRadius: 4 },
              emptyCircleStyle: { color: colors.progress.ring.track },
              // Sem fatias zeradas: com soma zero o ECharts dividiria o círculo em partes iguais.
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
