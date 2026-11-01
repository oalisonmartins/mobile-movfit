import { useTheme } from "@/contexts/theme"
import { createValueFormatter } from "@/utils/charts/create-value-formatter"
import { Chart } from "./Chart"
import { ChartPoint, FormatValue } from "./types"

// Espaço acima da maior barra (ou da meta) para o rótulo "Meta" não encostar no topo.
const VALUE_HEADROOM = 1.15

type BarChartProps = {
  data: ChartPoint[]
  name: string
  goal?: number
  height?: number
  color?: string
  formatValue: FormatValue
}

export const BarChart = ({ data, name, goal, height = 200, color, formatValue }: BarChartProps) => {
  const { colors } = useTheme()
  const { bar } = colors.chart

  return (
    <Chart
      height={height}
      accessibilityLabel={`Gráfico de ${name.toLowerCase()} com ${data.length} dias`}
      option={{
        tooltip: {
          valueFormatter: createValueFormatter(formatValue),
          axisPointer: { type: "shadow" },
        },
        xAxis: { type: "category", data: data.map(d => d.label), axisLabel: { interval: 0 } },
        yAxis: {
          type: "value",
          max: ({ max }) => Math.max(max, goal ?? 0) * VALUE_HEADROOM,
          axisLabel: { showMaxLabel: false },
        },
        series: [
          {
            type: "bar",
            name,
            color: color ?? bar.default,
            data: data.map(d => ({
              value: d.value,
              itemStyle: goal && d.value >= goal ? { color: bar.goalReached } : undefined,
            })),
            emphasis: { itemStyle: { opacity: 0.8 } },
            markLine: goal
              ? {
                  silent: true,
                  symbol: "none",
                  data: [{ yAxis: goal }],
                  lineStyle: { color: bar.goalLine, width: 1.5, type: [5, 4] },
                  label: {
                    formatter: "Meta",
                    position: "insideEndTop",
                    color: bar.goalLabel,
                  },
                }
              : undefined,
          },
        ],
      }}
    />
  )
}
