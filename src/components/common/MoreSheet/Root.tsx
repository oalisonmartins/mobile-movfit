import { type ReactNode, useEffect, useState } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { MoreSheetContext, type PeekedItem } from "./context"
import { useSheetTransition } from "./use-sheet-transition"

type Props = {
  visible: boolean
  onClose: () => void
  children: ReactNode
}

export const Root = ({ visible, onClose, children }: Props) => {
  const {
    theme: { zIndex },
  } = useUnistyles()
  const { mounted, progress, scrimStyle, sheetStyle } = useSheetTransition(
    visible,
    onClose,
  )
  const [peekedItem, setPeekedItem] = useState<PeekedItem | null>(null)

  useEffect(() => {
    if (!visible) {
      setPeekedItem(null)
    }
  }, [visible])

  if (!mounted) {
    return null
  }

  return (
    <MoreSheetContext
      value={{
        visible,
        onClose,
        progress,
        scrimStyle,
        sheetStyle,
        peekedItem,
        setPeekedItem,
      }}
    >
      <View
        pointerEvents={visible ? "box-none" : "none"}
        style={[styles.container, { zIndex: zIndex.dockSheet }]}
      >
        {children}
      </View>
    </MoreSheetContext>
  )
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
  },
})
