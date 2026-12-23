import * as Haptics from "expo-haptics"
import { CHART_HEIGHT } from "@/presentation/constants/body-measurement/measurement-comparison"
import { formatTick } from "@/presentation/helpers/charts/format-tick"
import { useMeasurementComparison } from "@/presentation/hooks/components/use-measurement-comparison"
import { Chart } from "@/shared/components/charts"

function buildAccessibilityLabel(seriesCount: number, datesCount: number) {
  return `Gráfico de barras comparando a variação de ${seriesCount} músculos em ${datesCount} medições`
}

export function Bars() {
  const { dates, series, activeIndex, selectIndex } = useMeasurementComparison()

  const variations = series.flatMap(item => {
    return item.variations
  })

  function changeIndex(index: number | null) {
    Haptics.selectionAsync()
    selectIndex(index)
  }

  return (
    <Chart.Root
      formatTick={formatTick}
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
          series={series.map(item => {
            return {
              key: item.site,
              label: item.label,
              color: item.color,
              values: item.variations,
            }
          })}
        />
      </Chart.Plot>
    </Chart.Root>
  )
}
