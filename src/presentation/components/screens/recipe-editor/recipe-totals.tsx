import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/presentation/components/shared/text"
import { RECIPE_EDITOR_COPY } from "@/presentation/copies/screens/recipe-editor"

interface RecipeTotalsProps {
  label: string
}

export const RecipeTotals = ({ label }: RecipeTotalsProps) => (
  <View style={styles.container}>
    <Text variant="caption" tone="muted">
      {RECIPE_EDITOR_COPY.portionHint}
    </Text>

    <Text variant="captionStrong" style={styles.totals}>
      {label}
    </Text>
  </View>
)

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
