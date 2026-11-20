import { type ReactNode } from "react"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { useDockMetrics } from "@/components/common/Dock"

type Props = {
  children: ReactNode
  aboveDock?: boolean
}

export const StickyFooter = ({ children, aboveDock }: Props) => {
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
        bottom: aboveDock ? dockMetrics.height + dockMetrics.bottom : 0,
        zIndex: zIndex.footer,
        paddingHorizontal: sizes.screen.paddingX,
        paddingTop: spacing[3],
        paddingBottom: aboveDock
          ? spacing[3]
          : Math.max(insets.bottom, spacing[4]),
        backgroundColor: aboveDock ? undefined : colors.surface.glass,
        borderTopWidth: aboveDock ? 0 : 1,
        borderTopColor: colors.surface.border,
        flexDirection: "row",
        gap: spacing[2.5],
      }}
    >
      {children}
    </View>
  )
}
