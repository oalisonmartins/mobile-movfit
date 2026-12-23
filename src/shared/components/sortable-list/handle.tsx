import { GripVertical } from "lucide-react-native"
import { View } from "react-native"
import { GestureDetector, usePanGesture } from "react-native-gesture-handler"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { scheduleOnRN } from "react-native-worklets"
import {
  DRAG_ACTIVATION_DELAY_IN_MS,
  HANDLE_SIZE,
} from "@/shared/constants/sortable-list"
import { useSortableItem } from "@/shared/hooks/components/use-sortable-item"
import { useSortableList } from "@/shared/hooks/components/use-sortable-list"
import { getTargetIndex } from "./get-target-index"

interface HandleProps {
  accessibilityLabel: string
}

export function Handle({ accessibilityLabel }: HandleProps) {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const { heights, activeIndex, targetIndex, translation, itemsCount, move } =
    useSortableList()
  const { index } = useSortableItem()

  const pan = usePanGesture({
    minDistance: 0,
    activateAfterLongPress: DRAG_ACTIVATION_DELAY_IN_MS,
    onActivate: () => {
      activeIndex.set(index)
      targetIndex.set(index)
      translation.set(0)
    },
    onUpdate: event => {
      translation.set(event.translationY)
      targetIndex.set(
        getTargetIndex({
          heights: heights.get(),
          activeIndex: index,
          translation: event.translationY,
        }),
      )
    },
    onDeactivate: () => {
      scheduleOnRN(move, index, targetIndex.get())
    },
  })

  const accessibilityActions = [
    ...(index > 0 ? [{ name: "moveUp", label: "Mover para cima" }] : []),
    ...(index < itemsCount - 1
      ? [{ name: "moveDown", label: "Mover para baixo" }]
      : []),
  ]

  return (
    <GestureDetector gesture={pan}>
      <View
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint="Pressione e arraste para reordenar"
        accessibilityActions={accessibilityActions}
        onAccessibilityAction={event => {
          if (event.nativeEvent.actionName === "moveUp") {
            move(index, index - 1)
          }

          if (event.nativeEvent.actionName === "moveDown") {
            move(index, index + 1)
          }
        }}
        hitSlop={(sizes.minTouch - HANDLE_SIZE) / 2}
        style={styles.handle}
      >
        <GripVertical size={sizes.icon.md} color={colors.text.muted} />
      </View>
    </GestureDetector>
  )
}

const styles = StyleSheet.create({
  handle: {
    width: HANDLE_SIZE,
    height: HANDLE_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
})
