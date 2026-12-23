import { Children, type ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { COLUMNS } from "@/presentation/constants/dashboard/quick-actions-sheet"
import { spacing } from "@/shared/theme"

interface GridProps {
  children: ReactNode
}

export function Grid({ children }: GridProps) {
  const items = Children.toArray(children)
  const rows = Array.from(
    { length: Math.ceil(items.length / COLUMNS) },
    (_, rowPosition) => {
      return items.slice(rowPosition * COLUMNS, rowPosition * COLUMNS + COLUMNS)
    },
  )

  return (
    <View style={styles.grid}>
      {rows.map((rowItems, rowPosition) => {
        return (
          <View key={`row-${rowPosition.toString()}`} style={styles.row}>
            {rowItems}

            {rowItems.length < COLUMNS && <View style={styles.filler} />}
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  grid: {
    gap: spacing[2.5],
  },
  row: {
    flexDirection: "row",
    gap: spacing[2.5],
  },
  filler: {
    flex: 1,
  },
})
