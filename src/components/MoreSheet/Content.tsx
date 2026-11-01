import type { ReactNode } from "react"
import { StyleSheet } from "react-native"
import Animated from "react-native-reanimated"
import { useTheme } from "@/contexts/theme"
import { useDockMetrics } from "../Dock"
import { useMoreSheet } from "./context"

type ContentProps = {
  children: ReactNode
}

export const Content = ({ children }: ContentProps) => {
  const { colors, radii, spacing, sizes, shadows } = useTheme()
  const { sheetStyle, onSheetLayout } = useMoreSheet()
  const dockMetrics = useDockMetrics()

  const dockClearance = dockMetrics.bottom + dockMetrics.height + spacing[3]

  return (
    <Animated.View
      accessibilityViewIsModal
      onLayout={onSheetLayout}
      style={[
        styles.container,
        {
          backgroundColor: colors.sheet.background,
          borderTopLeftRadius: radii["3xl"],
          borderTopRightRadius: radii["3xl"],
          paddingTop: spacing[2.5],
          paddingHorizontal: sizes.sheet.paddingX,
          paddingBottom: dockClearance,
        },
        shadows.cardHover,
        sheetStyle,
      ]}
    >
      {children}
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
})
