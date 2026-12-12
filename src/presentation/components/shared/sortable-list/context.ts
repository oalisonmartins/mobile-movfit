import { createContext, useContext } from "react"
import type { SharedValue } from "react-native-reanimated"

interface SortableListContextValue {
  heights: SharedValue<number[]>
  activeIndex: SharedValue<number>
  targetIndex: SharedValue<number>
  translation: SharedValue<number>
  itemsCount: number
  move: (from: number, to: number) => void
}

export const SortableListContext =
  createContext<SortableListContextValue | null>(null)

export const useSortableList = () => {
  const context = useContext(SortableListContext)

  if (!context) {
    throw new Error("useSortableList must be used within SortableList.Root")
  }

  return context
}

interface SortableItemContextValue {
  index: number
}

export const SortableItemContext =
  createContext<SortableItemContextValue | null>(null)

export const useSortableItem = () => {
  const context = useContext(SortableItemContext)

  if (!context) {
    throw new Error("useSortableItem must be used within SortableList.Item")
  }

  return context
}
