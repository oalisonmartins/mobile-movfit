import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { SortableList } from "@/shared/components/sortable-list"
import { radii, spacing } from "@/shared/theme"

interface RootProps {
  children: ReactNode
  onReorder: (from: number, to: number) => void
}

export function Root({ children, onReorder }: RootProps) {
  return (
    <View style={styles.card}>
      <SortableList.Root onReorder={onReorder}>{children}</SortableList.Root>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    card: {
      borderRadius: radii["2xl"],
      paddingLeft: spacing[1.5],
      paddingRight: spacing[3],
      backgroundColor: theme.colors.surface.card,
    },
  }
})
