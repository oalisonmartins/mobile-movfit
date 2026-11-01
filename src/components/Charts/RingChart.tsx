import { ReactNode } from "react"
import { View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { clampProgress } from "@/utils/numbers/clamp-progress"
import { Chart } from "./Chart"

type RingChartProps = {
  progress: number
  size?: "medium" | "large"
  color?: string
  trackColor?: string
  children?: ReactNode
}

export const RingChart = ({ progress, size = "medium", color, trackColor, children }: RingChartProps) => {
  const { colors, sizes } = useTheme()
  const { diameter, stroke } = sizes.ring[size]
  const value = clampProgress(progress)

  return (
    <View
      style={{ width: diameter, height: diameter }}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}
    >
      <Chart
        height={diameter}
        interactive={false}
        accessibilityLabel={`${Math.round(value * 100)}% concluído`}
        option={{
          series: [
            {
              type: "gauge",
              radius: "100%",
              startAngle: 90,
              endAngle: -270,
              min: 0,
              max: 1,
              silent: true,
              pointer: { show: false },
              axisTick: { show: false },
              splitLine: { show: false },
              axisLabel: { show: false },
              detail: { show: false },
              title: { show: false },
              axisLine: { lineStyle: { width: stroke, color: [[1, trackColor ?? colors.progress.ring.track]] } },
              progress: {
                show: true,
                roundCap: true,
                width: stroke,
                itemStyle: { color: value > 0 ? (color ?? colors.progress.ring.default) : "transparent" },
              },
              data: [{ value }],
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
