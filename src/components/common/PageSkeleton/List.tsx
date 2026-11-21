import { StyleSheet, View } from "react-native"
import { Skeleton } from "@/components/common/Feedback"
import { radii, spacing } from "@/constants/theme"
import { Card } from "./Card"
import { getKeys } from "./get-keys"

const ROW_HEIGHT = 60
const TILE_SIZE = 36
const TITLE_HEIGHT = 13
const TEXT_HEIGHT = 10

type Props = {
  rows?: number
}

export const List = ({ rows = 3 }: Props) => (
  <Card style={styles.card}>
    {getKeys("row", rows).map(key => (
      <View key={key} style={styles.row}>
        <Skeleton width={TILE_SIZE} height={TILE_SIZE} radius={radii.lg} />
        <View style={styles.texts}>
          <Skeleton width="50%" height={TITLE_HEIGHT} />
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
