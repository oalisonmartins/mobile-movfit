import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { RECIPE_EDITOR_COPY } from "@/presentation/copies/screens/recipe-editor"
import { Text } from "@/shared/components/text"

interface RecipeTotalsProps {
  label: string
}

export function RecipeTotals({ label }: RecipeTotalsProps) {
  return (
    <View style={styles.container}>
      <Text variant="caption" tone="muted">
        {RECIPE_EDITOR_COPY.portionHint}
      </Text>

      <Text variant="captionStrong" style={styles.totals}>
        {label}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totals: {
    fontVariant: ["tabular-nums"],
  },
})
