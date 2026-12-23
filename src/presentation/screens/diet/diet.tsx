import { StyleSheet, View } from "react-native"
import { OfflineBanner } from "@/presentation/components/offline-banner"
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
import { DIET_COPY } from "@/presentation/copies/screens/diet"
import type { UseDietReturn } from "@/presentation/hooks/screens/diet/use-diet"
import type { UseRecipesReturn } from "@/presentation/hooks/screens/recipes/use-recipes"
import { RecipesScreen } from "@/presentation/screens/recipes/recipes"
import { AreaGlow } from "@/shared/components/area-glow"
import { ConfirmSheet } from "@/shared/components/bottom-sheet/confirm-sheet"
import { ErrorState } from "@/shared/components/feedback"
import { Screen } from "@/shared/components/layout"
import { PageSkeleton } from "@/shared/components/page-skeleton"
import { spacing } from "@/shared/theme"

interface DietScreenProps extends UseDietReturn {
  recipes: UseRecipesReturn
}

export function DietScreen({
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
}: DietScreenProps) {
  function renderToday() {
    if (!hasDiet) {
      return <DietEmptyState {...emptyState} />
    }

    return (
      <>
        <CalorieBudget {...budget} />
        {suggestion.isVisible ? (
          <SuggestionRow onPress={suggestion.onPress} />
        ) : null}
        <MacroRow.Root>
          {macros.map(({ key, ...macro }) => {
            return <MacroRow.Macro key={key} {...macro} />
          })}
        </MacroRow.Root>
        <LogFoodActions {...logFoodActions} />
        <DayPicker.Root accessibilityLabel={DIET_COPY.daysLabel}>
          {days.map(({ date, ...day }) => {
            return <DayPicker.Day key={date} {...day} />
          })}
        </DayPicker.Root>
        <MealTimeline.Root>
          {timeline.map(({ id, entries, ...meal }) => {
            return (
              <MealTimeline.Meal key={id} {...meal}>
                <MealTimeline.Entries {...entries} />
              </MealTimeline.Meal>
            )
          })}
        </MealTimeline.Root>
      </>
    )
  }

  function renderContent() {
    if (selectedTab === "recipes") {
      return <RecipesScreen {...recipes} />
    }
    if (isPending) {
      return (
        <PageSkeleton.Root accessibilityLabel={DIET_COPY.loading}>
          <PageSkeleton.Stats columns={4} />
          <PageSkeleton.Label />
          <PageSkeleton.List rows={4} />
        </PageSkeleton.Root>
      )
    }
    if (error) {
      return <ErrorState message={error.message} onRetry={refresh} />
    }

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
