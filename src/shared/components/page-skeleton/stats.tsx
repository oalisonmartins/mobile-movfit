import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Skeleton } from "@/shared/components/feedback"
import {
  BAR_HEIGHT,
  STATS_LABEL_HEIGHT,
  VALUE_HEIGHT,
} from "@/shared/constants/page-skeleton"
import { radii, spacing } from "@/shared/theme"
import { Card } from "./card"
import { getKeys } from "./get-keys"

interface StatsProps {
  columns?: number
}

export function Stats({ columns = 3 }: StatsProps) {
  return (
    <Card style={styles.card}>
      {getKeys("stat", columns).map(key => {
        return (
          <View key={key} style={styles.column}>
            <Skeleton width="60%" height={STATS_LABEL_HEIGHT} />

            <Skeleton width="70%" height={VALUE_HEIGHT} />

            <Skeleton height={BAR_HEIGHT} radius={radii.full} />
          </View>
        )
      })}
    </Card>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: spacing[3.5],
  },
  column: {
    flex: 1,
    gap: spacing[2],
  },
})
