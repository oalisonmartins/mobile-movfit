import { Children, type ReactNode, useCallback } from "react"
import { View } from "react-native"
import { useSharedValue } from "react-native-reanimated"
import { SortableListContext } from "./context"

interface RootProps {
  children: ReactNode
  onReorder: (from: number, to: number) => void
}

export const Root = ({ children, onReorder }: RootProps) => {
  const heights = useSharedValue<number[]>([])
  const activeIndex = useSharedValue(-1)
  const targetIndex = useSharedValue(-1)
  const translation = useSharedValue(0)

  const move = useCallback(
    (from: number, to: number) => {
      if (from !== to) {
        onReorder(from, to)
      }

      activeIndex.set(-1)
      targetIndex.set(-1)
      translation.set(0)
    },
    [onReorder, activeIndex, targetIndex, translation],
  )

  return (
    <SortableListContext.Provider
      value={{ heights, activeIndex, targetIndex, translation, itemsCount: Children.count(children), move }}
    >
      <View>{children}</View>
    </SortableListContext.Provider>
  )
}
