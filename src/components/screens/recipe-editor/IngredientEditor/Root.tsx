import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { radii, spacing } from "@/constants/theme"
import { RECIPE_EDITOR_COPY } from "@/copies/screens/recipe-editor"

type Props = {
  error?: string
  isEmpty: boolean
  children: ReactNode
  footer: ReactNode
}

export const Root = ({ error, isEmpty, children, footer }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <Text variant="label" tone="secondary" accessibilityRole="header">
        {RECIPE_EDITOR_COPY.ingredients}
      </Text>
      {isEmpty && !error ? (
        <Text variant="sm" tone="muted">
          {RECIPE_EDITOR_COPY.noIngredients}
        </Text>
      ) : null}
      {isEmpty ? null : (
        <View style={[styles.card, { backgroundColor: colors.recipes.card }]}>
          {children}
        </View>
      )}
      {error ? (
        <Text variant="caption" color={colors.text.danger}>
          {error}
        </Text>
      ) : null}
      {footer}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2],
  },
  card: {
    borderRadius: radii["2xl"],
    paddingVertical: spacing[0.5],
    paddingLeft: spacing[3.5],
    paddingRight: spacing[1],
  },
})
