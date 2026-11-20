import type { ReactNode } from "react"
import { StyleSheet } from "react-native"
import Animated from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { Dock, useDockMetrics } from "@/components/common/Dock"
import { useMoreSheet } from "./context"
import { Label } from "./Label"

type Props = {
  children: ReactNode
}

export const Content = ({ children }: Props) => {
  const {
    theme: { sizes, spacing },
  } = useUnistyles()
  const { sheetStyle } = useMoreSheet()
  const dockMetrics = useDockMetrics()

  return (
    <Animated.View
      accessibilityViewIsModal
      style={[
        styles.container,
        {
          right: sizes.dock.sideGutter,
          bottom: dockMetrics.bottom + dockMetrics.height + spacing[2.5],
        },
        sheetStyle,
      ]}
    >
      <Dock.Surface
        style={{
          width: dockMetrics.moreButtonSize,
          padding: sizes.dock.padding,
        }}
      >
        {children}
      </Dock.Surface>

      <Label />
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    transformOrigin: "bottom",
  },
})
