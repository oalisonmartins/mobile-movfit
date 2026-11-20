import { createContext, use } from "react"
import type { ViewStyle } from "react-native"
import type { AnimatedStyle, SharedValue } from "react-native-reanimated"

export type PeekedItem = {
  label: string
  index: number
}

type MoreSheetContextData = {
  visible: boolean
  onClose: () => void
  progress: SharedValue<number>
  scrimStyle: AnimatedStyle<ViewStyle>
  sheetStyle: AnimatedStyle<ViewStyle>
  peekedItem: PeekedItem | null
  setPeekedItem: (peekedItem: PeekedItem | null) => void
}

export const MoreSheetContext = createContext<MoreSheetContextData | null>(null)

export const useMoreSheet = () => {
  const context = use(MoreSheetContext)

  if (!context) {
    throw new Error(
      "Os componentes do MoreSheet devem ser usados dentro de <MoreSheet.Root>.",
    )
  }

  return context
}
