import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { radii, spacing } from "@/constants/theme"
import { SortableList } from "@/presentation/components/shared/sortable-list"
import { Text } from "@/presentation/components/shared/text"

interface RootProps {
  children: ReactNode
  title: string
  hint: string
  onReorder: (from: number, to: number) => void
}

export const Root = ({ children, title, hint, onReorder }: RootProps) => {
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

const styles = StyleSheet.create(theme => ({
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
}))
