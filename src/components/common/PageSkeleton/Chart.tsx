import { StyleSheet } from "react-native"
import { Skeleton } from "@/components/common/Feedback"
import { spacing } from "@/constants/theme"
import { Card } from "./Card"

const LABEL_HEIGHT = 12
const CHART_HEIGHT = 180

export const Chart = () => (
  <Card style={styles.card}>
    <Skeleton width="35%" height={LABEL_HEIGHT} />
    <Skeleton height={CHART_HEIGHT} />
  </Card>
)

const styles = StyleSheet.create({
  card: {
    gap: spacing[3],
  },
})
