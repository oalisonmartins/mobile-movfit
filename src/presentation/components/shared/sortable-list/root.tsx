import { Children, type ReactNode, useCallback, useEffect } from "react"
import { View } from "react-native"
import { useSharedValue } from "react-native-reanimated"
import { SortableListContext } from "./context"

interface RootProps {
  children: ReactNode
  onReorder: (from: number, to: number) => void
}

export const Root = ({ children, onReorder }: RootProps) => {
  const itemsCount = Children.count(children)
  const heights = useSharedValue<number[]>([])
  const activeIndex = useSharedValue(-1)
  const targetIndex = useSharedValue(-1)
  const translation = useSharedValue(0)

  useEffect(() => {
    heights.modify(current => {
      "worklet"

      return current.slice(0, itemsCount)
    })
  }, [heights, itemsCount])

  const move = useCallback(
    (from: number, to: number) => {
      const clampedTo = Math.min(Math.max(to, 0), itemsCount - 1)

      if (from !== clampedTo) {
        onReorder(from, clampedTo)
      }

      activeIndex.set(-1)
      targetIndex.set(-1)
      translation.set(0)
    },
    [onReorder, itemsCount, activeIndex, targetIndex, translation],
  )

  return (
    <SortableListContext.Provider
      value={{
        heights,
        activeIndex,
        targetIndex,
        translation,
        itemsCount,
        move,
      }}
    >
      <View>{children}</View>
    </SortableListContext.Provider>
  )
}
