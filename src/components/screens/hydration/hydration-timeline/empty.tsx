import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/components/shared/text"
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
