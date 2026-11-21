import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { SortableList } from "@/components/common/SortableList"
import { Text } from "@/components/common/Text"
import { radii, spacing } from "@/constants/theme"

type Props = {
  title: string
  hint: string
  onReorder: (from: number, to: number) => void
  children: ReactNode
}

export const Root = ({ title, hint, onReorder, children }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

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
      <View style={[styles.card, { backgroundColor: colors.surface.card }]}>
        <SortableList.Root onReorder={onReorder}>{children}</SortableList.Root>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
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
  },
})
