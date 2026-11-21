import { StyleSheet, View } from "react-native"
import { Text } from "@/components/common/Text"
import { RECIPE_EDITOR_COPY } from "@/copies/screens/recipe-editor"

type Props = {
  label: string
}

export const RecipeTotals = ({ label }: Props) => (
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
