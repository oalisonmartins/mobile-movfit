import { StyleSheet, View } from "react-native"
import { Text } from "@/components/common/Text"
import { spacing } from "@/constants/theme"
import { HYDRATION_COPY } from "@/copies/screens/hydration"

export const Empty = () => (
  <View style={styles.container}>
    <Text variant="body" tone="muted">
      {HYDRATION_COPY.empty}
    </Text>
  </View>
)

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing[4],
  },
})
