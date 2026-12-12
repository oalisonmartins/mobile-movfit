import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { radii, spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"
import { RECIPE_EDITOR_COPY } from "@/presentation/copies/screens/recipe-editor"

interface RootProps {
  children: ReactNode
  error?: string
  isEmpty: boolean
  footer: ReactNode
}

export const Root = ({ children, error, isEmpty, footer }: RootProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <Text variant="label" tone="secondary" accessibilityRole="header">
        {RECIPE_EDITOR_COPY.ingredients}
      </Text>

      {isEmpty && !error && (
        <Text variant="sm" tone="muted">
          {RECIPE_EDITOR_COPY.noIngredients}
        </Text>
      )}

      {!isEmpty && <View style={styles.card}>{children}</View>}

      {!!error && (
        <Text variant="caption" color={colors.text.danger}>
          {error}
        </Text>
      )}

      {footer}
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    gap: spacing[2],
  },
  card: {
    borderRadius: radii["2xl"],
    paddingVertical: spacing[0.5],
    paddingLeft: spacing[3.5],
    paddingRight: spacing[1],
    backgroundColor: theme.colors.recipes.card,
  },
}))
