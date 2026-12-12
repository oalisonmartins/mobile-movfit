import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { radii, spacing } from "@/constants/theme"
import { SortableList } from "@/presentation/components/shared/sortable-list"

interface RootProps {
  children: ReactNode
  onReorder: (from: number, to: number) => void
}

export const Root = ({ children, onReorder }: RootProps) => {
  return (
    <View style={styles.card}>
      <SortableList.Root onReorder={onReorder}>{children}</SortableList.Root>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  card: {
    borderRadius: radii["2xl"],
    paddingLeft: spacing[1.5],
    paddingRight: spacing[3],
    backgroundColor: theme.colors.surface.card,
  },
}))
