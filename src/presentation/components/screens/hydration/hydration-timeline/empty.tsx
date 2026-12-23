import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { HYDRATION_COPY } from "@/presentation/copies/screens/hydration"
import { Text } from "@/shared/components/text"
import { spacing } from "@/shared/theme"

export function Empty() {
  return (
    <View style={styles.container}>
      <Text variant="body" tone="muted">
        {HYDRATION_COPY.empty}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing[4],
  },
})
