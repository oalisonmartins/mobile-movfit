import { BookOpen, SearchX } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { RecipeCategoryFilter } from "@/presentation/components/screens/recipes/recipe-category-filter"
import { RecipeCoverGrid } from "@/presentation/components/screens/recipes/recipe-cover-grid"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/presentation/components/shared/feedback"
import { SearchField } from "@/presentation/components/shared/search-field"
import { RECIPES_COPY } from "@/presentation/copies/screens/recipes"
import type { RecipesState } from "@/presentation/hooks/screens/use-recipes"

type Props = RecipesState

export const RecipesScreen = ({
  isPending,
  error,
  refresh,
  isEmpty,
  hasNoResults,
  onNewRecipe,
  search,
  categoryFilter,
  recipes,
}: Props) => {
  if (isPending) return <ScreenSkeleton cards={2} />
  if (error) return <ErrorState message={error.message} onRetry={refresh} />
  if (isEmpty)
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
          {recipes.map(({ id, ...recipe }) => (
            <RecipeCoverGrid.Card key={id} {...recipe} />
          ))}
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
