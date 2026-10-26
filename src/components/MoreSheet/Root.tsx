import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { MoreSheetContext } from "./context"
import { useSheetTransition } from "./use-sheet-transition"

type RootProps = {
  visible: boolean
  onClose: () => void
  children: ReactNode
}

export const Root = ({ visible, onClose, children }: RootProps) => {
  const { zIndex } = useTheme()
  const { mounted, scrimStyle, sheetStyle, onSheetLayout } = useSheetTransition(visible, onClose)

  if (!mounted) {
    return null
  }

  return (
    <MoreSheetContext value={{ visible, onClose, scrimStyle, sheetStyle, onSheetLayout }}>
      <View pointerEvents={visible ? "box-none" : "none"} style={[styles.container, { zIndex: zIndex.dockSheet }]}>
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
