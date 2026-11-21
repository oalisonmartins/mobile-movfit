import { StyleSheet, View } from "react-native"
import { Skeleton } from "@/components/common/Feedback"
import { radii, sizes, spacing } from "@/constants/theme"
import { Card } from "./Card"

const TILE_SIZE = 44
const TILE_RADIUS = 14
const TITLE_HEIGHT = 14
const TEXT_HEIGHT = 10

export const Action = () => (
  <Card style={styles.card}>
    <View style={styles.row}>
      <Skeleton width={TILE_SIZE} height={TILE_SIZE} radius={TILE_RADIUS} />
      <View style={styles.texts}>
        <Skeleton width="55%" height={TITLE_HEIGHT} />
        <Skeleton width="75%" height={TEXT_HEIGHT} />
      </View>
    </View>
    <Skeleton height={sizes.button.default} radius={radii.full} />
  </Card>
)

const styles = StyleSheet.create({
  card: {
    gap: spacing[3.5],
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
  },
  texts: {
    flex: 1,
    gap: spacing[2],
  },
})
