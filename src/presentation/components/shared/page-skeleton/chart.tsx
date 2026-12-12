import { StyleSheet } from "react-native-unistyles"
import { CHART_HEIGHT, LABEL_HEIGHT } from "@/constants/page-skeleton"
import { spacing } from "@/constants/theme"
import { Skeleton } from "@/presentation/components/shared/feedback"
import { Card } from "./card"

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
