import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { SUGGESTIONS_ROW_MIN_HEIGHT } from "@/constants/diet-editor/meal-block"
import { spacing } from "@/constants/theme"
import { Button } from "@/presentation/components/shared/button"
import { Text } from "@/presentation/components/shared/text"

interface RowProps {
  name: string
  restoreLabel: string
  restoreAccessibilityLabel: string
  onRestore: () => void
}

export const Row = ({
  name,
  restoreLabel,
  restoreAccessibilityLabel,
  onRestore,
}: RowProps) => {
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
