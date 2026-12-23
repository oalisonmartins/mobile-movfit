import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Skeleton } from "@/shared/components/feedback"
import { DAY_SIZE, DAYS_IN_WEEK } from "@/shared/constants/page-skeleton"
import { radii, spacing } from "@/shared/theme"
import { getKeys } from "./get-keys"

export function Trail() {
  return (
    <View style={styles.container}>
      {getKeys("day", DAYS_IN_WEEK).map(key => {
        return (
          <Skeleton
            key={key}
            width={DAY_SIZE}
            height={DAY_SIZE}
            radius={radii.full}
          />
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing[1],
  },
})
