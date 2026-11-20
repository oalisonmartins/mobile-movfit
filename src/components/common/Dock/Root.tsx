import { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { useDockMetrics } from "./use-dock-metrics"

type Props = {
  children: ReactNode
  trailingInset?: number
}

export const Root = ({ children, trailingInset = 0 }: Props) => {
  const {
    theme: { sizes, zIndex },
  } = useUnistyles()
  const { bottom } = useDockMetrics()

  const left = sizes.dock.sideGutter
  const right = sizes.dock.sideGutter + trailingInset

  return (
    <View
      style={[styles.container, { left, right, bottom, zIndex: zIndex.dock }]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    alignItems: "center",
    pointerEvents: "box-none",
  },
})
