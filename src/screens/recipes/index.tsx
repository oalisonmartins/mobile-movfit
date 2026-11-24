import { BookOpen, SearchX } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/components/common/Feedback"
import { SearchField } from "@/components/common/SearchField"
import { RecipeCategoryFilter } from "@/components/screens/recipes/RecipeCategoryFilter"
import { RecipeCoverGrid } from "@/components/screens/recipes/RecipeCoverGrid"
import { spacing } from "@/constants/theme"
import { RECIPES_COPY } from "@/copies/screens/recipes"
import type { RecipesState } from "@/hooks/screens/use-recipes"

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
