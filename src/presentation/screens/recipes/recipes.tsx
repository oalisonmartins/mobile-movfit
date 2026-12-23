import { BookOpen, SearchX } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { RecipeCategoryFilter } from "@/presentation/components/screens/recipes/recipe-category-filter"
import { RecipeCoverGrid } from "@/presentation/components/screens/recipes/recipe-cover-grid"
import { RECIPES_COPY } from "@/presentation/copies/screens/recipes"
import type { UseRecipesReturn } from "@/presentation/hooks/screens/recipes/use-recipes"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/shared/components/feedback"
import { SearchField } from "@/shared/components/search-field"
import { spacing } from "@/shared/theme"

interface RecipesScreenProps extends UseRecipesReturn {}

export function RecipesScreen({
  isPending,
  error,
  refresh,
  isEmpty,
  hasNoResults,
  onNewRecipe,
  search,
  categoryFilter,
  recipes,
}: RecipesScreenProps) {
  if (isPending) {
    return <ScreenSkeleton cards={2} />
  }
  if (error) {
    return <ErrorState message={error.message} onRetry={refresh} />
  }
  if (isEmpty) {
    return (
      <EmptyState
        icon={BookOpen}
        tone="success"
        title={RECIPES_COPY.empty.title}
        description={RECIPES_COPY.empty.description}
        actionLabel={RECIPES_COPY.empty.action}
        onAction={onNewRecipe}
      />
    )
  }

  return (
    <View style={styles.container}>
      <SearchField
        {...search}
        placeholder={RECIPES_COPY.searchPlaceholder}
        accessibilityLabel={RECIPES_COPY.searchLabel}
      />
      <RecipeCategoryFilter {...categoryFilter} />
      {hasNoResults ? (
        <EmptyState
          variant="inline"
          icon={SearchX}
          title={RECIPES_COPY.noResults}
          description={RECIPES_COPY.noResultsHint}
        />
      ) : (
        <RecipeCoverGrid.Root>
          {recipes.map(({ id, ...recipe }) => {
            return <RecipeCoverGrid.Card key={id} {...recipe} />
          })}
        </RecipeCoverGrid.Root>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[3.5],
  },
})
