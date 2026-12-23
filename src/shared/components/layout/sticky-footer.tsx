import { type ReactNode } from "react"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { useDockMetrics } from "@/shared/hooks/components/use-dock-metrics"

interface StickyFooterProps {
  children: ReactNode
  isAboveDock?: boolean
}

export function StickyFooter({ children, isAboveDock }: StickyFooterProps) {
  const {
    theme: { colors, spacing, sizes, zIndex },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const dockMetrics = useDockMetrics()
  return (
    <View
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: isAboveDock ? dockMetrics.height + dockMetrics.bottom : 0,
        zIndex: zIndex.footer,
        paddingHorizontal: sizes.screen.paddingX,
        paddingTop: spacing[3],
        paddingBottom: isAboveDock
          ? spacing[3]
          : Math.max(insets.bottom, spacing[4]),
        backgroundColor: isAboveDock ? undefined : colors.surface.glass,
        borderTopWidth: isAboveDock ? 0 : 1,
        borderTopColor: colors.surface.border,
        flexDirection: "row",
        gap: spacing[2.5],
      }}
    >
      {children}
    </View>
  )
}
