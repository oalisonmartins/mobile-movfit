import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"
import { HYDRATION_COPY } from "@/presentation/copies/screens/hydration"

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
