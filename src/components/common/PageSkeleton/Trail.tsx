import { StyleSheet, View } from "react-native"
import { Skeleton } from "@/components/common/Feedback"
import { radii, spacing } from "@/constants/theme"
import { getKeys } from "./get-keys"

const DAY_SIZE = 40
const DAYS_IN_WEEK = 7

export const Trail = () => (
  <View style={styles.container}>
    {getKeys("day", DAYS_IN_WEEK).map(key => (
      <Skeleton
        key={key}
        width={DAY_SIZE}
        height={DAY_SIZE}
        radius={radii.full}
      />
    ))}
  </View>
)

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing[1],
  },
})
