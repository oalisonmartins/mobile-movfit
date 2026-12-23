import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { SUGGESTIONS_ROW_MIN_HEIGHT } from "@/presentation/constants/diet-editor/meal-block"
import { Button } from "@/shared/components/button"
import { Text } from "@/shared/components/text"
import { spacing } from "@/shared/theme"

interface RowProps {
  name: string
  restoreLabel: string
  restoreAccessibilityLabel: string
  onRestore: () => void
}

export function Row({
  name,
  restoreLabel,
  restoreAccessibilityLabel,
  onRestore,
}: RowProps) {
  return (
    <View style={styles.row}>
      <Text variant="body" style={styles.name} numberOfLines={1}>
        {name}
      </Text>
      <Button
        label={restoreLabel}
        variant="ghost"
        size="sm"
        accessibilityLabel={restoreAccessibilityLabel}
        onPress={onRestore}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    minHeight: SUGGESTIONS_ROW_MIN_HEIGHT,
  },
  name: {
    flex: 1,
  },
})
