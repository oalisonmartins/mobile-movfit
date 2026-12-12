import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import {
  LIST_TILE_SIZE,
  LIST_TITLE_HEIGHT,
  ROW_HEIGHT,
  TEXT_HEIGHT,
} from "@/constants/page-skeleton"
import { radii, spacing } from "@/constants/theme"
import { Skeleton } from "@/presentation/components/shared/feedback"
import { Card } from "./card"
import { getKeys } from "./get-keys"

interface ListProps {
  rows?: number
}

export const List = ({ rows = 3 }: ListProps) => (
  <Card style={styles.card}>
    {getKeys("row", rows).map(key => (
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
    ))}
  </Card>
)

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
