import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Skeleton } from "@/components/shared/feedback"
import { DAY_SIZE, DAYS_IN_WEEK } from "@/constants/page-skeleton"
import { radii, spacing } from "@/constants/theme"
import { getKeys } from "./get-keys"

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
