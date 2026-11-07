import { useWindowDimensions } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useTheme } from "@/contexts/theme"
import { DOCK_SLOTS } from "./slots"

export const useDockMetrics = () => {
  const { sizes, spacing } = useTheme()
  const insets = useSafeAreaInsets()
  const { width: screenWidth } = useWindowDimensions()

  const height = sizes.dock.itemHeight + sizes.dock.padding * 2
  const bottom = insets.bottom + sizes.dock.bottomOffset
  const gap = spacing[2]
  const moreButtonSize = height

  const availableWidth = screenWidth - sizes.dock.sideGutter * 2 - sizes.dock.padding * 2 - moreButtonSize - gap
  const itemWidth = Math.min(sizes.dock.itemWidth, availableWidth / DOCK_SLOTS.length)

  return { height, bottom, gap, moreButtonSize, itemWidth }
}
