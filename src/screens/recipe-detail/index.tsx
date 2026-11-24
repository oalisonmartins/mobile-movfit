import { ScrollView, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { IngredientList } from "@/components/screens/recipe-detail/ingredient-list"
import { PortionSelector } from "@/components/screens/recipe-detail/portion-selector"
import { RecipeFacts } from "@/components/screens/recipe-detail/recipe-facts"
import { RecipeHero } from "@/components/screens/recipe-detail/recipe-hero"
import { RecipeMenuSheet } from "@/components/screens/recipe-detail/recipe-menu-sheet"
import { ConfirmSheet } from "@/components/shared/bottom-sheet/confirm-sheet"
import { Button } from "@/components/shared/button"
import { ErrorState, ScreenSkeleton } from "@/components/shared/feedback"
import { StickyFooter } from "@/components/shared/layout"
import { Text } from "@/components/shared/text"
import { sizes, spacing } from "@/constants/theme"
import { RECIPE_DETAIL_COPY } from "@/copies/screens/recipe-detail"
import type { RecipeDetailState } from "@/hooks/screens/use-recipe-detail"

const FOOTER_SPACE = 150

type Props = RecipeDetailState

export const RecipeDetailScreen = ({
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
}: Props) => {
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
