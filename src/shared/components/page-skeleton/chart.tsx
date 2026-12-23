import { StyleSheet } from "react-native-unistyles"
import { Skeleton } from "@/shared/components/feedback"
import { CHART_HEIGHT, LABEL_HEIGHT } from "@/shared/constants/page-skeleton"
import { spacing } from "@/shared/theme"
import { Card } from "./card"

export function Chart() {
  return (
    <Card style={styles.card}>
      <Skeleton width="35%" height={LABEL_HEIGHT} />

      <Skeleton height={CHART_HEIGHT} />
    </Card>
  )
}

const styles = StyleSheet.create({
  card: {
    gap: spacing[3],
  },
})
