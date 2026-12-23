import { useWindowDimensions } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { DOCK_SLOTS } from "@/shared/components/dock/slots"

export function useDockMetrics() {
  const {
    theme: { sizes, spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { width: screenWidth } = useWindowDimensions()

  const height = sizes.dock.itemHeight + sizes.dock.padding * 2
  const bottom = insets.bottom + sizes.dock.bottomOffset
  const gap = spacing[2]
  const quickAddButtonSize = height

  const availableWidth =
    screenWidth -
    sizes.dock.sideGutter * 2 -
    sizes.dock.padding * 2 -
    quickAddButtonSize -
    gap
  const itemWidth = Math.min(
    sizes.dock.itemWidth,
    availableWidth / DOCK_SLOTS.length,
  )

  return { height, bottom, gap, quickAddButtonSize, itemWidth }
}
