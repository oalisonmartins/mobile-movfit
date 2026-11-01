import { ReactNode, useState } from "react"
import { View } from "react-native"
import { GestureDetector, useCompetingGestures, usePanGesture, useTapGesture } from "react-native-gesture-handler"
import { useChartReveal } from "@/hooks/charts/use-chart-reveal"
import { useWidth } from "@/hooks/charts/use-width"
import { buildChartLayout } from "@/utils/charts/build-chart-layout"
import { ChartScale } from "@/utils/charts/get-value-domain"
import { ChartContext } from "./context"

const HORIZONTAL_ACTIVATION_OFFSET = 8
const VERTICAL_FAILURE_OFFSET = 12

interface RootProps {
  labels: string[]
  values: (number | null)[]
  accessibilityLabel: string
  height?: number
  scale?: ChartScale
  maximum?: number
  hasBoundaryGap?: boolean
  children: ReactNode
}

export const Root = ({
  labels,
  values,
  accessibilityLabel,
  height = 200,
  scale = "fit",
  maximum,
  hasBoundaryGap = false,
  children,
}: RootProps) => {
  const { width, onLayout } = useWidth()

  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const definedValues = values.filter((value): value is number => value !== null)
  const revealProgress = useChartReveal(`${labels.join("|")}#${definedValues.join("|")}`)

  const layout = buildChartLayout({ width, height, labels, values: definedValues, scale, maximum, hasBoundaryGap })

  const selectIndexAt = (positionX: number) => {
    setActiveIndex(layout.getIndexAt(positionX))
  }

  const toggleIndexAt = (positionX: number) => {
    const index = layout.getIndexAt(positionX)

    setActiveIndex(currentIndex => (currentIndex === index ? null : index))
  }

  const tap = useTapGesture({
    runOnJS: true,
    onActivate: event => toggleIndexAt(event.x),
  })

  const pan = usePanGesture({
    runOnJS: true,
    activeOffsetX: [-HORIZONTAL_ACTIVATION_OFFSET, HORIZONTAL_ACTIVATION_OFFSET],
    failOffsetY: [-VERTICAL_FAILURE_OFFSET, VERTICAL_FAILURE_OFFSET],
    onUpdate: event => selectIndexAt(event.x),
  })

  const gesture = useCompetingGestures(pan, tap)

  return (
    <ChartContext.Provider value={{ labels, width, height, layout, hasBoundaryGap, activeIndex, revealProgress }}>
      <GestureDetector gesture={gesture}>
        <View onLayout={onLayout} style={{ height }} accessible accessibilityLabel={accessibilityLabel}>
          {width > 0 ? children : null}
        </View>
      </GestureDetector>
    </ChartContext.Provider>
  )
}
