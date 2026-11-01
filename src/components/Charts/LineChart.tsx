import { createValueFormatter } from "@/utils/charts/create-value-formatter"
import { Chart } from "./Chart"
import { FormatValue, LineSeries } from "./types"

type LineChartProps = {
  labels: string[]
  series: LineSeries[]
  height?: number
  formatValue: FormatValue
  showLegend?: boolean
}

export const LineChart = ({ labels, series, height = 240, formatValue, showLegend = true }: LineChartProps) => {
  return (
    <Chart
      height={height}
      accessibilityLabel={`Gráfico de medidas com ${series.length} séries`}
      option={{
        grid: showLegend ? { outerBounds: { bottom: 28 } } : {},
        legend: { show: showLegend },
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
