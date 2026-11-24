import { StyleSheet, View } from "react-native"
import { AreaGlow } from "@/components/common/AreaGlow"
import { ConfirmSheet } from "@/components/common/BottomSheet"
import { ErrorState } from "@/components/common/Feedback"
import { Screen } from "@/components/common/Layout"
import { OfflineBanner } from "@/components/common/OfflineBanner"
import { PageSkeleton } from "@/components/common/PageSkeleton"
import { CalorieBudget } from "@/components/screens/diet/CalorieBudget"
import { DayPicker } from "@/components/screens/diet/DayPicker"
import { DietEmptyState } from "@/components/screens/diet/DietEmptyState"
import { DietHeader } from "@/components/screens/diet/DietHeader"
import { DietMenuSheet } from "@/components/screens/diet/DietMenuSheet"
import { DietTabs } from "@/components/screens/diet/DietTabs"
import { LogFoodActions } from "@/components/screens/diet/LogFoodActions"
import { MacroRow } from "@/components/screens/diet/MacroRow"
import { MealTimeline } from "@/components/screens/diet/MealTimeline"
import { SuggestionRow } from "@/components/screens/macro-target/SuggestionRow"
import { SuggestionSheet } from "@/components/screens/macro-target/SuggestionSheet"
import { spacing } from "@/constants/theme"
import { DIET_COPY } from "@/copies/screens/diet"
import type { DietState } from "@/hooks/screens/use-diet"
import type { RecipesState } from "@/hooks/screens/use-recipes"
import { RecipesScreen } from "@/screens/recipes"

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
        withDock
        onRefresh={refresh}
        refreshing={isRefreshing}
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
            destructive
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
