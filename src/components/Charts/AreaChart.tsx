import { useTheme } from "@/contexts/theme"
import { createValueFormatter } from "@/utils/charts/create-value-formatter"
import { verticalGradient } from "@/utils/charts/vertical-gradient"
import { Chart } from "./Chart"
import { ChartPoint, FormatValue } from "./types"

type AreaChartProps = {
  data: ChartPoint[]
  name: string
  height?: number
  formatValue: FormatValue
}

export const AreaChart = ({ data, name, height = 200, formatValue }: AreaChartProps) => {
  const { colors } = useTheme()
  const { area } = colors.chart

  return (
    <Chart
      height={height}
      accessibilityLabel={`Gráfico de ${name.toLowerCase()} com ${data.length} registros`}
      option={{
        tooltip: { valueFormatter: createValueFormatter(formatValue) },
        xAxis: { type: "category", boundaryGap: false, data: data.map(d => d.label) },
        yAxis: { type: "value", scale: true },
        series: [
          {
            type: "line",
            name,
            data: data.map(d => d.value),
            color: area.stroke,
            areaStyle: { color: verticalGradient(area.fillFrom, area.fillFromOpacity, area.fillToOpacity) },
          },
        ],
      }}
    />
  )
}
