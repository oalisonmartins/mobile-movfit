import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { SortableList } from "@/shared/components/sortable-list"
import { Text } from "@/shared/components/text"
import { radii, spacing } from "@/shared/theme"

interface RootProps {
  children: ReactNode
  title: string
  hint: string
  onReorder: (from: number, to: number) => void
}

export function Root({ children, title, hint, onReorder }: RootProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="label" tone="secondary" accessibilityRole="header">
          {title}
        </Text>

        <Text variant="caption" tone="muted">
          {hint}
        </Text>
      </View>

      <View style={styles.card}>
        <SortableList.Root onReorder={onReorder}>{children}</SortableList.Root>
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      gap: spacing[2],
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: spacing[1],
    },
    card: {
      borderRadius: radii["2xl"],
      paddingLeft: spacing[1],
      paddingRight: spacing[3],
      overflow: "hidden",
      backgroundColor: theme.colors.surface.card,
    },
  }
})
