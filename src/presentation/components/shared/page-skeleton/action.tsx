import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import {
  TEXT_HEIGHT,
  TILE_RADIUS,
  TILE_SIZE,
  TITLE_HEIGHT,
} from "@/constants/page-skeleton"
import { radii, sizes, spacing } from "@/constants/theme"
import { Skeleton } from "@/presentation/components/shared/feedback"
import { Card } from "./card"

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
