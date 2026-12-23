import { SearchX, X } from "lucide-react-native"
import { ActivityIndicator, StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { FoodList } from "@/presentation/components/screens/add-food/food-list"
import { MealSelector } from "@/presentation/components/screens/add-food/meal-selector"
import { ScanButton } from "@/presentation/components/screens/add-food/scan-button"
import { ProductSheet } from "@/presentation/components/screens/diet/product-sheet"
import { ADD_FOOD_COPY } from "@/presentation/copies/screens/add-food"
import type { UseAddFoodReturn } from "@/presentation/hooks/screens/diet/use-add-food"
import { EmptyState } from "@/shared/components/feedback"
import { BackHeader, Screen } from "@/shared/components/layout"
import { SearchField } from "@/shared/components/search-field"
import { spacing } from "@/shared/theme"

interface AddFoodScreenProps extends UseAddFoodReturn {}

type FoodRows = UseAddFoodReturn["results"]

export function AddFoodScreen({
  onClose,
  mealSelector,
  search,
  onScan,
  isSearching,
  isSearchFetching,
  searchError,
  resultsTitle,
  results,
  hasNoResults,
  plannedFoods,
  recentFoods,
  productSheet,
}: AddFoodScreenProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  function renderRows(rows: FoodRows) {
    return rows.map((row, index) => {
      return (
        <FoodList.Row
          key={row.id}
          name={row.name}
          action={row.action}
          meta={row.meta}
          accessibilityLabel={row.kcalLabel}
          kcalLabel={row.kcalLabel}
          onPress={row.onPress}
          isFirst={index === 0}
        />
      )
    })
  }

  function renderResults() {
    if (hasNoResults) {
      return (
        <EmptyState
          variant="inline"
          icon={SearchX}
          title={searchError ? searchError.message : ADD_FOOD_COPY.noResults}
          description={searchError ? undefined : ADD_FOOD_COPY.noResultsHint}
        />
      )
    }
    if (results.length === 0) {
      return null
    }

    return (
      <FoodList.Root title={resultsTitle}>{renderRows(results)}</FoodList.Root>
    )
  }

  const shouldShowResults = isSearching || recentFoods.length === 0

  return (
    <Screen
      hasDock={false}
      contentStyle={styles.content}
      header={
        <BackHeader
          title={ADD_FOOD_COPY.title}
          backIcon={X}
          backLabel={ADD_FOOD_COPY.close}
          onBack={onClose}
        />
      }
    >
      {mealSelector ? <MealSelector {...mealSelector} /> : null}
      <SearchField
        {...search}
        placeholder={ADD_FOOD_COPY.searchPlaceholder}
        accessibilityLabel={ADD_FOOD_COPY.searchLabel}
        trailing={onScan ? <ScanButton onPress={onScan} /> : null}
      />

      {plannedFoods ? (
        <FoodList.Root title={plannedFoods.title} action={plannedFoods.action}>
          {plannedFoods.foods.map(({ id, ...food }, foodIndex) => {
            return <FoodList.Row key={id} isFirst={foodIndex === 0} {...food} />
          })}
        </FoodList.Root>
      ) : null}

      {!isSearching && recentFoods.length > 0 ? (
        <FoodList.Root title={ADD_FOOD_COPY.recents}>
          {renderRows(recentFoods)}
        </FoodList.Root>
      ) : null}

      {isSearchFetching ? (
        <ActivityIndicator color={colors.status.activityIndicator} />
      ) : null}

      {shouldShowResults ? renderResults() : null}

      <ProductSheet {...productSheet} />
    </Screen>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: spacing[4],
  },
})
