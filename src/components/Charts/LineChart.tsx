import { createValueFormatter } from "@/utils/charts/create-value-formatter"
import { Chart } from "./Chart"
import { FormatValue, LineSeries } from "./types"

type LineChartProps = {
  labels: string[]
  series: LineSeries[]
  height?: number
  formatValue: FormatValue
}

export const LineChart = ({ labels, series, height = 240, formatValue }: LineChartProps) => {
  return (
    <Chart
      height={height}
      accessibilityLabel={`Gráfico de medidas com ${series.length} séries`}
      option={{
        grid: { outerBounds: { bottom: 28 } },
        legend: {},
        tooltip: { valueFormatter: createValueFormatter(formatValue) },
        xAxis: { type: "category", boundaryGap: false, data: labels },
        yAxis: { type: "value", scale: true },
        series: series.map(s => ({
          type: "line",
          name: s.label,
          data: s.values,
          color: s.color,
          connectNulls: true,
        })),
      }}
    />
  )
}
