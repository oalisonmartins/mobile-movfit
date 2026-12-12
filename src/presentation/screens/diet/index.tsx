import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { CalorieBudget } from "@/presentation/components/screens/diet/calorie-budget"
import { DayPicker } from "@/presentation/components/screens/diet/day-picker"
import { DietEmptyState } from "@/presentation/components/screens/diet/diet-empty-state"
import { DietHeader } from "@/presentation/components/screens/diet/diet-header"
import { DietMenuSheet } from "@/presentation/components/screens/diet/diet-menu-sheet"
import { DietTabs } from "@/presentation/components/screens/diet/diet-tabs"
import { LogFoodActions } from "@/presentation/components/screens/diet/log-food-actions"
import { MacroRow } from "@/presentation/components/screens/diet/macro-row"
import { MealTimeline } from "@/presentation/components/screens/diet/meal-timeline"
import { SuggestionRow } from "@/presentation/components/screens/macro-target/suggestion-row"
import { SuggestionSheet } from "@/presentation/components/screens/macro-target/suggestion-sheet"
import { AreaGlow } from "@/presentation/components/shared/area-glow"
import { ConfirmSheet } from "@/presentation/components/shared/bottom-sheet/confirm-sheet"
import { ErrorState } from "@/presentation/components/shared/feedback"
import { Screen } from "@/presentation/components/shared/layout"
import { OfflineBanner } from "@/presentation/components/shared/offline-banner"
import { PageSkeleton } from "@/presentation/components/shared/page-skeleton"
import { DIET_COPY } from "@/presentation/copies/screens/diet"
import type { DietState } from "@/presentation/hooks/screens/use-diet"
import type { RecipesState } from "@/presentation/hooks/screens/use-recipes"
import { RecipesScreen } from "@/presentation/screens/recipes"

type Props = DietState & {
  recipes: RecipesState
}

export const DietScreen = ({
  isPending,
  error,
  isRefreshing,
  refresh,
  hasDiet,
  selectedTab,
  onTabChange,
  header,
  budget,
  macros,
  logFoodActions,
  days,
  timeline,
  emptyState,
  menuSheet,
  deactivateSheet,
  recipes,
  suggestion,
  suggestionSheet,
}: Props) => {
  const renderToday = () => {
    if (!hasDiet) return <DietEmptyState {...emptyState} />

    return (
      <>
        <CalorieBudget {...budget} />
        {suggestion.isVisible ? (
          <SuggestionRow onPress={suggestion.onPress} />
        ) : null}
        <MacroRow.Root>
          {macros.map(({ key, ...macro }) => (
            <MacroRow.Macro key={key} {...macro} />
          ))}
        </MacroRow.Root>
        <LogFoodActions {...logFoodActions} />
        <DayPicker.Root accessibilityLabel={DIET_COPY.daysLabel}>
          {days.map(({ date, ...day }) => (
            <DayPicker.Day key={date} {...day} />
          ))}
        </DayPicker.Root>
        <MealTimeline.Root>
          {timeline.map(({ id, entries, ...meal }) => (
            <MealTimeline.Meal key={id} {...meal}>
              <MealTimeline.Entries {...entries} />
            </MealTimeline.Meal>
          ))}
        </MealTimeline.Root>
      </>
    )
  }

  const renderContent = () => {
    if (selectedTab === "recipes") return <RecipesScreen {...recipes} />
    if (isPending)
      return (
        <PageSkeleton.Root accessibilityLabel={DIET_COPY.loading}>
          <PageSkeleton.Stats columns={4} />
          <PageSkeleton.Label />
          <PageSkeleton.List rows={4} />
        </PageSkeleton.Root>
      )
    if (error) return <ErrorState message={error.message} onRetry={refresh} />

    return renderToday()
  }

  return (
    <View style={styles.container}>
      <Screen
        hasDock
        onRefresh={refresh}
        isRefreshing={isRefreshing}
        contentStyle={styles.content}
      >
        <DietHeader
          {...header}
          onEdit={selectedTab === "today" ? header.onEdit : undefined}
          onMore={selectedTab === "today" ? header.onMore : undefined}
          onNewRecipe={
            selectedTab === "recipes" ? recipes.onNewRecipe : undefined
          }
        />
        <OfflineBanner />
        <DietTabs selectedTab={selectedTab} onChange={onTabChange} />
        {renderContent()}
      </Screen>
      <AreaGlow area="diet" />
      <SuggestionSheet {...suggestionSheet} />
      {hasDiet ? (
        <>
          <DietMenuSheet {...menuSheet} />
          <ConfirmSheet
            {...deactivateSheet}
            title={DIET_COPY.deactivate.title}
            description={DIET_COPY.deactivate.description}
            confirmLabel={DIET_COPY.deactivate.confirm}
            isDestructive
          />
        </>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: spacing[3],
    gap: spacing[4],
  },
})
