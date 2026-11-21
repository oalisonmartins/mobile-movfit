import { StyleSheet, View } from "react-native"
import { Skeleton } from "@/components/common/Feedback"
import { radii, spacing } from "@/constants/theme"
import { Card } from "./Card"
import { getKeys } from "./get-keys"

const LABEL_HEIGHT = 10
const VALUE_HEIGHT = 18
const BAR_HEIGHT = 4

type Props = {
  columns?: number
}

export const Stats = ({ columns = 3 }: Props) => (
  <Card style={styles.card}>
    {getKeys("stat", columns).map(key => (
      <View key={key} style={styles.column}>
        <Skeleton width="60%" height={LABEL_HEIGHT} />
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
