import { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { useDockMetrics } from "@/shared/hooks/components/use-dock-metrics"
import { zIndex } from "@/shared/theme"

interface RootProps {
  children: ReactNode
  trailingInset?: number
}

export function Root({ children, trailingInset = 0 }: RootProps) {
  const {
    theme: { sizes },
  } = useUnistyles()
  const { bottom } = useDockMetrics()

  const left = sizes.dock.sideGutter
  const right = sizes.dock.sideGutter + trailingInset

  return (
    <View style={[styles.container, { left, right, bottom }]}>{children}</View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    alignItems: "center",
    pointerEvents: "box-none",
    zIndex: zIndex.dock,
  },
})
