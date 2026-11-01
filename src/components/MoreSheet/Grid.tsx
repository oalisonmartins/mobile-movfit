import { router } from "expo-router"
import { StyleSheet, View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { useMoreSheet } from "./context"
import type { MoreItem } from "./items"
import { Tile } from "./Tile"

const COLUMNS = 2

type GridProps = {
  items: MoreItem[]
}

export const Grid = ({ items }: GridProps) => {
  const { spacing } = useTheme()
  const { onClose } = useMoreSheet()

  const rows = Array.from({ length: Math.ceil(items.length / COLUMNS) }, (_, rowIndex) => {
    return items.slice(rowIndex * COLUMNS, rowIndex * COLUMNS + COLUMNS)
  })

  const pressItem = (item: MoreItem) => {
    onClose()
    router.navigate(item.href)
  }

  return (
    <View style={{ gap: spacing[2.5] }}>
      {rows.map(row => (
        <View key={row.map(item => item.key).join("-")} style={[styles.row, { gap: spacing[2.5] }]}>
          {row.map(item => (
            <Tile key={item.key} item={item} onPress={() => pressItem(item)} />
          ))}

          {row.length < COLUMNS ? <View style={{ flex: COLUMNS - row.length }} /> : null}
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
  },
})
