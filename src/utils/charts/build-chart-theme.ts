import { Colors, radii } from "@/constants/theme"
import { withAlpha } from "../colors/with-alpha"
import { formatNumber } from "../numbers/format-number"

export const buildChartTheme = (colors: Colors) => {
  const chart = colors.chart

  return {
    color: chart.series,
    backgroundColor: "transparent",
    textStyle: {
      fontSize: 10,
      color: chart.axis,
    },
    grid: {
      top: 12,
      right: 4,
      bottom: 0,
      left: 0,
    },
    categoryAxis: {
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: chart.axis, fontSize: 10, margin: 10, hideOverlap: true },
      splitLine: { show: false },
    },
    valueAxis: {
      splitNumber: 4,
      axisLabel: { color: chart.axis, fontSize: 10, margin: 8, formatter: (value: number) => formatNumber(value, 1) },
      splitLine: { lineStyle: { color: chart.grid, type: [4, 4] } },
    },
    tooltip: {
      trigger: "axis",
      confine: true,
      backgroundColor: chart.tooltip.background,
      borderColor: chart.tooltip.border,
      borderWidth: 1,
      borderRadius: radii.md,
      padding: [8, 12],
      textStyle: { color: chart.tooltip.text, fontSize: 12 },
      axisPointer: {
        lineStyle: { color: chart.pointer, type: [3, 3] },
        shadowStyle: { color: withAlpha(chart.pointer, 0.12) },
      },
    },
    legend: {
      bottom: 0,
      icon: "roundRect",
      itemWidth: 10,
      itemHeight: 10,
      itemGap: 16,
      textStyle: { color: colors.text.muted, fontSize: 11 },
    },
    line: {
      smooth: true,
      smoothMonotone: "x",
      symbol: "circle",
      symbolSize: 7,
      lineStyle: { width: 2, cap: "round", join: "round" },
      itemStyle: { borderColor: chart.point.ring, borderWidth: 2 },
      emphasis: { scale: 1.6 },
    },
    bar: {
      barMaxWidth: 28,
      barCategoryGap: "35%",
      itemStyle: { borderRadius: [radii.xs, radii.xs, 0, 0] },
    },
  }
}
