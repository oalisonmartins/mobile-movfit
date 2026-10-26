import { createContext, use } from "react"
import type { LayoutChangeEvent, ViewStyle } from "react-native"
import type { AnimatedStyle } from "react-native-reanimated"

type MoreSheetContextData = {
  visible: boolean
  onClose: () => void
  scrimStyle: AnimatedStyle<ViewStyle>
  sheetStyle: AnimatedStyle<ViewStyle>
  onSheetLayout: (event: LayoutChangeEvent) => void
}

export const MoreSheetContext = createContext<MoreSheetContextData | null>(null)

export const useMoreSheet = () => {
  const context = use(MoreSheetContext)

  if (!context) {
    throw new Error("Os componentes do MoreSheet devem ser usados dentro de <MoreSheet.Root>.")
  }

  return context
}
