import { LinearGradient } from "expo-linear-gradient"

import { useTheme } from "@/contexts/theme"
import { withAlpha } from "@/utils/colors/with-alpha"
import { useDockMetrics } from "./Dock"

export function DockFade({ extraHeight = 0 }: { extraHeight?: number }) {
  const { colors, sizes, zIndex } = useTheme()
  const dockMetrics = useDockMetrics()

  const fadeColor = colors.surface.background

  const height = dockMetrics.bottom + dockMetrics.height + sizes.dock.fadeHeight + extraHeight

  return (
    <LinearGradient
      pointerEvents="none"
      colors={[withAlpha(fadeColor, 0), withAlpha(fadeColor, 0.85), fadeColor]}
      locations={[0, 0.45, 1]}
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height,
        zIndex: zIndex.dockFade,
      }}
    />
  )
}
