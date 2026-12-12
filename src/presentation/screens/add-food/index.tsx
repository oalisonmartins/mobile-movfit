import { SearchX, X } from "lucide-react-native"
import { ActivityIndicator, StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { FoodList } from "@/presentation/components/screens/add-food/food-list"
import { MealSelector } from "@/presentation/components/screens/add-food/meal-selector"
import { ScanButton } from "@/presentation/components/screens/add-food/scan-button"
import { ProductSheet } from "@/presentation/components/screens/diet/product-sheet"
import { EmptyState } from "@/presentation/components/shared/feedback"
import { BackHeader, Screen } from "@/presentation/components/shared/layout"
import { SearchField } from "@/presentation/components/shared/search-field"
import { ADD_FOOD_COPY } from "@/presentation/copies/screens/add-food"
import type { AddFoodState } from "@/presentation/hooks/screens/use-add-food"

type Props = AddFoodState

type FoodRows = AddFoodState["results"]

export const AddFoodScreen = ({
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
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  const renderRows = (rows: FoodRows) =>
    rows.map(({ id, ...row }, rowIndex) => (
      <FoodList.Row key={id} isFirst={rowIndex === 0} {...row} />
    ))

  const renderResults = () => {
    if (hasNoResults)
      return (
        <EmptyState
          variant="inline"
          icon={SearchX}
          title={searchError ? searchError.message : ADD_FOOD_COPY.noResults}
          description={searchError ? undefined : ADD_FOOD_COPY.noResultsHint}
        />
      )
    if (results.length === 0) return null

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
          {plannedFoods.foods.map(({ id, ...food }, foodIndex) => (
            <FoodList.Row key={id} isFirst={foodIndex === 0} {...food} />
          ))}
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
