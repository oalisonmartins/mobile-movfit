import { LinearGradient } from "expo-linear-gradient"
import { useUnistyles } from "react-native-unistyles"
import { withAlpha } from "@/shared/helpers/colors/with-alpha"
import { useDockMetrics } from "@/shared/hooks/components/use-dock-metrics"

interface DockFadeProps {
  extraHeight?: number
}

export function DockFade({ extraHeight = 0 }: DockFadeProps) {
  const {
    theme: { colors, sizes, zIndex },
  } = useUnistyles()
  const dockMetrics = useDockMetrics()

  const fadeColor = colors.surface.background

  const height =
    dockMetrics.bottom +
    dockMetrics.height +
    sizes.dock.fadeHeight +
    extraHeight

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
