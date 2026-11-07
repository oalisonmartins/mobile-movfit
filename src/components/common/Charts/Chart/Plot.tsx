import { ReactNode } from "react"
import { StyleSheet } from "react-native"
import Svg from "react-native-svg"
import { useChart } from "./context"

type Props = {
  children: ReactNode
}

export const Plot = ({ children }: Props) => {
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
