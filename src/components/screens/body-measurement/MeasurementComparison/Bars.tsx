import * as Haptics from "expo-haptics"
import { Chart } from "@/components/common/Charts"
import { useMeasurementComparison } from "./context"

const CHART_HEIGHT = 176

const buildAccessibilityLabel = (seriesCount: number, datesCount: number) => {
  return `Gráfico de barras comparando a variação de ${seriesCount} músculos em ${datesCount} medições`
}

export const Bars = () => {
  const { dates, series, activeIndex, selectIndex } = useMeasurementComparison()

  const variations = series.flatMap(item => item.variationsInCm)

  const changeIndex = (index: number | null) => {
    Haptics.selectionAsync()
    selectIndex(index)
  }

  return (
    <Chart.Root
      height={CHART_HEIGHT}
      labels={dates}
      values={variations}
      hasBoundaryGap
      activeIndex={activeIndex}
      onActiveIndexChange={changeIndex}
      accessibilityLabel={buildAccessibilityLabel(series.length, dates.length)}
    >
      <Chart.Plot>
        <Chart.Grid />
        <Chart.XAxis highlightActive />
        <Chart.GroupedBars
          series={series.map(item => ({
            key: item.site,
            label: item.label,
            color: item.color,
            values: item.variationsInCm,
          }))}
        />
      </Chart.Plot>
    </Chart.Root>
  )
}
