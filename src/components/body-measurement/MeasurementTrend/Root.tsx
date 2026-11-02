import { type ReactNode, useState } from "react"
import { StyleSheet, View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { MeasurementTrendContext } from "./context"

interface RootProps {
  label: string
  color: string
  dates: string[]
  values: number[]
  isFirst?: boolean
  children: ReactNode
}

export const Root = ({ label, color, dates, values, isFirst = false, children }: RootProps) => {
  const { colors, spacing } = useTheme()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const emphasizedIndex = activeIndex !== null && activeIndex < values.length ? activeIndex : values.length - 1

  return (
    <MeasurementTrendContext
      value={{ label, color, dates, values, activeIndex, emphasizedIndex, selectIndex: setActiveIndex }}
    >
      <View
        style={{
          gap: spacing[2],
          paddingTop: isFirst ? 0 : spacing[3],
          borderTopWidth: isFirst ? 0 : StyleSheet.hairlineWidth,
          borderTopColor: colors.surface.divider,
        }}
      >
        {children}
      </View>
    </MeasurementTrendContext>
  )
}
