import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Skeleton } from "@/shared/components/feedback"
import {
  TEXT_HEIGHT,
  TILE_RADIUS,
  TILE_SIZE,
  TITLE_HEIGHT,
} from "@/shared/constants/page-skeleton"
import { radii, sizes, spacing } from "@/shared/theme"
import { Card } from "./card"

export function Action() {
  return (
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
}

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
