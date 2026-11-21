import { Children, type ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"

const COLUMNS = 2

type Props = {
  children: ReactNode
}

export const Grid = ({ children }: Props) => {
  const items = Children.toArray(children)
  const rows = Array.from(
    { length: Math.ceil(items.length / COLUMNS) },
    (_, rowPosition) =>
      items.slice(rowPosition * COLUMNS, rowPosition * COLUMNS + COLUMNS),
  )

  return (
    <View style={styles.grid}>
      {rows.map((rowItems, rowPosition) => (
        <View key={`row-${rowPosition.toString()}`} style={styles.row}>
          {rowItems}
          {rowItems.length < COLUMNS ? <View style={styles.filler} /> : null}
        </View>
      ))}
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
