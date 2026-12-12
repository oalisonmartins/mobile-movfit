import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import {
  BAR_HEIGHT,
  STATS_LABEL_HEIGHT,
  VALUE_HEIGHT,
} from "@/constants/page-skeleton"
import { radii, spacing } from "@/constants/theme"
import { Skeleton } from "@/presentation/components/shared/feedback"
import { Card } from "./card"
import { getKeys } from "./get-keys"

interface StatsProps {
  columns?: number
}

export const Stats = ({ columns = 3 }: StatsProps) => (
  <Card style={styles.card}>
    {getKeys("stat", columns).map(key => (
      <View key={key} style={styles.column}>
        <Skeleton width="60%" height={STATS_LABEL_HEIGHT} />

        <Skeleton width="70%" height={VALUE_HEIGHT} />

        <Skeleton height={BAR_HEIGHT} radius={radii.full} />
      </View>
    ))}
  </Card>
)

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
