import SvgChart, { SVGRenderer } from "@wuba/react-native-echarts/svgChart"
import { EChartsOption } from "echarts"
import { BarChart, GaugeChart, LineChart, PieChart } from "echarts/charts"
import { GridComponent, LegendComponent, MarkLineComponent, TooltipComponent } from "echarts/components"
import * as echarts from "echarts/core"
import { ComponentRef, useEffect, useRef, useState } from "react"
import { View } from "react-native"
import { colors } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { useWidth } from "@/hooks/charts/use-width"
import { buildChartTheme } from "@/utils/charts/build-chart-theme"

type ChartProps = {
  option: EChartsOption
  height: number
  accessibilityLabel: string
  // Gráficos só de leitura (anel, sparkline) não capturam toques, para não disputar gestos com a tela.
  interactive?: boolean
}

echarts.use([
  SVGRenderer,
  BarChart,
  GaugeChart,
  LineChart,
  PieChart,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  TooltipComponent,
])

echarts.registerTheme("movfit-light", buildChartTheme(colors.light))
echarts.registerTheme("movfit-dark", buildChartTheme(colors.dark))

export const Chart = ({ option, height, accessibilityLabel, interactive = true }: ChartProps) => {
  const { scheme, reduceMotion } = useTheme()
  const { width, onLayout } = useWidth()

  const svgRef = useRef<ComponentRef<typeof SvgChart> | null>(null)

  const [chart, setChart] = useState<echarts.ECharts | null>(null)

  useEffect(() => {
    if (!svgRef.current || !width) return

    const instance = echarts.init(svgRef.current, `movfit-${scheme}`, {
      renderer: "svg",
      width,
      height,
    })

    setChart(instance)

    return () => instance.dispose()
  }, [scheme, width, height])

  useEffect(() => {
    if (!chart || chart.isDisposed()) return

    chart.setOption({ animation: !reduceMotion, ...option }, { notMerge: true })
  }, [chart, option, reduceMotion])

  return (
    <View onLayout={onLayout} style={{ height }} accessible accessibilityLabel={accessibilityLabel}>
      <SvgChart ref={svgRef} handleGesture={interactive} />
    </View>
  )
}
