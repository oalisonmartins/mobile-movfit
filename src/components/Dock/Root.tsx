import { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { useDockMetrics } from "./use-dock-metrics"

interface RootProps {
  children: ReactNode
  trailingInset?: number
}

export const Root = ({ children, trailingInset = 0 }: RootProps) => {
  const { sizes, zIndex } = useTheme()
  const { bottom } = useDockMetrics()

  const left = sizes.dock.sideGutter
  const right = sizes.dock.sideGutter + trailingInset

  return <View style={[styles.container, { left, right, bottom, zIndex: zIndex.dock }]}>{children}</View>
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    alignItems: "center",
    pointerEvents: "box-none",
  },
})
