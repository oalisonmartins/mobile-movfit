import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Skeleton } from "@/shared/components/feedback"
import {
  LIST_TILE_SIZE,
  LIST_TITLE_HEIGHT,
  ROW_HEIGHT,
  TEXT_HEIGHT,
} from "@/shared/constants/page-skeleton"
import { radii, spacing } from "@/shared/theme"
import { Card } from "./card"
import { getKeys } from "./get-keys"

interface ListProps {
  rows?: number
}

export function List({ rows = 3 }: ListProps) {
  return (
    <Card style={styles.card}>
      {getKeys("row", rows).map(key => {
        return (
          <View key={key} style={styles.row}>
            <Skeleton
              width={LIST_TILE_SIZE}
              height={LIST_TILE_SIZE}
              radius={radii.lg}
            />

            <View style={styles.texts}>
              <Skeleton width="50%" height={LIST_TITLE_HEIGHT} />

              <Skeleton width="30%" height={TEXT_HEIGHT} />
            </View>
          </View>
        )
      })}
    </Card>
  )
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: spacing[2],
  },
  row: {
    minHeight: ROW_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
  },
  texts: {
    flex: 1,
    gap: spacing[2],
  },
})
