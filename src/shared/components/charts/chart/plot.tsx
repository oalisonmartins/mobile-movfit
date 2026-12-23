import { ReactNode } from "react"
import Svg from "react-native-svg"
import { StyleSheet } from "react-native-unistyles"
import { useChart } from "@/shared/hooks/components/use-chart"

interface PlotProps {
  children: ReactNode
}

export function Plot({ children }: PlotProps) {
  const { width, height } = useChart()

  return (
    <Svg width={width} height={height} style={styles.plot}>
      {children}
    </Svg>
  )
}

const styles = StyleSheet.create({
  plot: {
    ...StyleSheet.absoluteFill,
  },
})
