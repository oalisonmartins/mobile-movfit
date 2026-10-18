import { View } from "react-native"
import { Chart } from "./Chart"

type SparklineProps = {
  data: number[]
  color: string
  width: number
  height: number
}

export const Sparkline = ({ data, color, width, height }: SparklineProps) => {
  return (
    <View style={{ width }}>
      <Chart
        height={height}
        interactive={false}
        accessibilityLabel={`Tendência com ${data.length} registros`}
        option={{
          grid: { top: 3, right: 3, bottom: 3, left: 3, outerBoundsMode: "none" },
          xAxis: { type: "category", show: false, boundaryGap: false },
          yAxis: { type: "value", show: false, scale: true },
          series: [
            {
              type: "line",
              data,
              color,
              silent: true,
              showSymbol: false,
              lineStyle: { width: 2 },
            },
          ],
        }}
      />
    </View>
  )
}
