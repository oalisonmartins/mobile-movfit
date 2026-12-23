import { ReactNode, useState } from "react"
import { View } from "react-native"
import {
  GestureDetector,
  useCompetingGestures,
  usePanGesture,
  useTapGesture,
} from "react-native-gesture-handler"
import {
  HORIZONTAL_ACTIVATION_OFFSET,
  VERTICAL_FAILURE_OFFSET,
} from "@/shared/constants/charts/chart"
import { buildChartLayout } from "@/shared/helpers/charts/build-chart-layout"
import { ChartScale } from "@/shared/helpers/charts/get-value-domain/types"
import { useChartReveal } from "@/shared/hooks/charts/use-chart-reveal"
import { useWidth } from "@/shared/hooks/charts/use-width"
import { ChartContext } from "./context"

interface RootProps {
  formatTick: (value: number) => string
  children: ReactNode
  labels: string[]
  values: (number | null)[]
  accessibilityLabel: string
  height?: number
  scale?: ChartScale
  maximum?: number
  hasBoundaryGap?: boolean
  activeIndex?: number | null
  onActiveIndexChange?: (index: number | null) => void
}

export function Root({
  formatTick,
  children,
  labels,
  values,
  accessibilityLabel,
  height = 200,
  scale = "fit",
  maximum,
  hasBoundaryGap = false,
  activeIndex: controlledActiveIndex,
  onActiveIndexChange,
}: RootProps) {
  const { width, onLayout } = useWidth()

  const [internalActiveIndex, setInternalActiveIndex] = useState<number | null>(
    null,
  )
  const isControlled = controlledActiveIndex !== undefined
  const activeIndex = isControlled ? controlledActiveIndex : internalActiveIndex

  function setActiveIndex(index: number | null) {
    if (index === activeIndex) {
      return
    }
    if (!isControlled) {
      setInternalActiveIndex(index)
    }
    onActiveIndexChange?.(index)
  }

  const definedValues = values.filter((value): value is number => {
    return value !== null
  })
  const revealProgress = useChartReveal(
    `${labels.join("|")}#${definedValues.join("|")}`,
  )

  const layout = buildChartLayout({
    formatTick,
    width,
    height,
    labels,
    values: definedValues,
    scale,
    maximum,
    hasBoundaryGap,
  })

  function selectIndexAt(positionX: number) {
    setActiveIndex(layout.getIndexAt(positionX))
  }

  function toggleIndexAt(positionX: number) {
    const index = layout.getIndexAt(positionX)

    setActiveIndex(activeIndex === index ? null : index)
  }

  const tap = useTapGesture({
    runOnJS: true,
    onActivate: event => {
      toggleIndexAt(event.x)
    },
  })

  const pan = usePanGesture({
    runOnJS: true,
    activeOffsetX: [
      -HORIZONTAL_ACTIVATION_OFFSET,
      HORIZONTAL_ACTIVATION_OFFSET,
    ],
    failOffsetY: [-VERTICAL_FAILURE_OFFSET, VERTICAL_FAILURE_OFFSET],
    onUpdate: event => {
      selectIndexAt(event.x)
    },
  })

  const gesture = useCompetingGestures(pan, tap)

  const plot = (
    <View
      onLayout={onLayout}
      style={{ height }}
      accessible
      accessibilityLabel={accessibilityLabel}
    >
      {width > 0 && children}
    </View>
  )

  return (
    <ChartContext.Provider
      value={{
        labels,
        width,
        height,
        layout,
        hasBoundaryGap,
        activeIndex,
        revealProgress,
      }}
    >
      <GestureDetector gesture={gesture}>{plot}</GestureDetector>
    </ChartContext.Provider>
  )
}
