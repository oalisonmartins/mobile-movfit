import * as Haptics from "expo-haptics"
import { CHART_HEIGHT } from "@/constants/body-measurement/measurement-comparison"
import { Chart } from "@/presentation/components/shared/charts"
import { useMeasurementComparison } from "./context"

const buildAccessibilityLabel = (seriesCount: number, datesCount: number) => {
  return `Gráfico de barras comparando a variação de ${seriesCount} músculos em ${datesCount} medições`
}

export const Bars = () => {
  const { dates, series, activeIndex, selectIndex } = useMeasurementComparison()

  const variations = series.flatMap(item => item.variations)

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

        <Chart.XAxis hasActiveHighlight />

        <Chart.GroupedBars
          series={series.map(item => ({
            key: item.site,
            label: item.label,
            color: item.color,
            values: item.variations,
          }))}
        />
      </Chart.Plot>
    </Chart.Root>
  )
}
