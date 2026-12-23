import { ScrollView, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { IngredientList } from "@/presentation/components/screens/recipe-detail/ingredient-list"
import { PortionSelector } from "@/presentation/components/screens/recipe-detail/portion-selector"
import { RecipeFacts } from "@/presentation/components/screens/recipe-detail/recipe-facts"
import { RecipeHero } from "@/presentation/components/screens/recipe-detail/recipe-hero"
import { RecipeMenuSheet } from "@/presentation/components/screens/recipe-detail/recipe-menu-sheet"
import { RECIPE_DETAIL_COPY } from "@/presentation/copies/screens/recipe-detail"
import type { UseRecipeDetailReturn } from "@/presentation/hooks/screens/recipes/use-recipe-detail"
import { ConfirmSheet } from "@/shared/components/bottom-sheet/confirm-sheet"
import { Button } from "@/shared/components/button"
import { ErrorState, ScreenSkeleton } from "@/shared/components/feedback"
import { StickyFooter } from "@/shared/components/layout"
import { Text } from "@/shared/components/text"
import { sizes, spacing } from "@/shared/theme"

const FOOTER_SPACE = 150

interface RecipeDetailScreenProps extends UseRecipeDetailReturn {}

export function RecipeDetailScreen({
  isPending,
  error,
  refresh,
  hero,
  eyebrow,
  name,
  description,
  facts,
  ingredients,
  portionSelector,
  logLabel,
  isLogging,
  onLog,
  menuSheet,
  removeSheet,
}: RecipeDetailScreenProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const isReady = !isPending && !error

  return (
    <View
      style={[styles.container, { backgroundColor: colors.surface.background }]}
    >
      <ScrollView
        contentContainerStyle={{
          paddingBottom: isReady ? FOOTER_SPACE : spacing[6],
        }}
        showsVerticalScrollIndicator={false}
      >
        <RecipeHero {...hero} />
        <View style={styles.content}>
          {isPending ? <ScreenSkeleton cards={2} /> : null}
          {!isPending && error ? (
            <ErrorState message={error.message} onRetry={refresh} />
          ) : null}
          {isReady ? (
            <>
              <View style={styles.texts}>
                {eyebrow ? (
                  <Text variant="captionStrong" color={colors.area.diet.accent}>
                    {eyebrow}
                  </Text>
                ) : null}
                <Text variant="pageTitle" accessibilityRole="header">
                  {name}
                </Text>
                {description ? (
                  <Text variant="body" tone="secondary">
                    {description}
                  </Text>
                ) : null}
              </View>
              <RecipeFacts facts={facts} />
              <IngredientList {...ingredients} />
            </>
          ) : null}
        </View>
      </ScrollView>
      {isReady ? (
        <StickyFooter>
          <View style={styles.footer}>
            <PortionSelector {...portionSelector} />
            <Button
              label={logLabel}
              size="lg"
              isFullWidth
              isLoading={isLogging}
              onPress={onLog}
            />
          </View>
        </StickyFooter>
      ) : null}
      <RecipeMenuSheet {...menuSheet} />
      <ConfirmSheet
        {...removeSheet}
        title={RECIPE_DETAIL_COPY.removeConfirm.title}
        description={RECIPE_DETAIL_COPY.removeConfirm.description}
        confirmLabel={RECIPE_DETAIL_COPY.removeConfirm.confirm}
        isDestructive
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: spacing[4],
    paddingHorizontal: sizes.screen.paddingX,
    gap: spacing[3.5],
  },
  texts: {
    gap: spacing[1],
  },
  footer: {
    flex: 1,
    gap: spacing[3],
  },
})
