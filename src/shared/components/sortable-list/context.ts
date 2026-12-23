import { createContext } from "react"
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

interface SortableItemContextValue {
  index: number
}

export const SortableItemContext =
  createContext<SortableItemContextValue | null>(null)
