import { useDiet } from "@/presentation/hooks/screens/diet"
import { useRecipes } from "@/presentation/hooks/screens/recipes"
import { DietScreen } from "@/presentation/screens/diet/diet"

export default function ActiveDietContainer() {
  const {
    budget,
    days,
    deactivateSheet,
    emptyState,
    error,
    hasDiet,
    header,
    isPending,
    isRefreshing,
    logFoodActions,
    macros,
    menuSheet,
    selectedTab,
    timeline,
    onTabChange,
    refresh,
    suggestion,
    suggestionSheet,
  } = useDiet()
  const recipes = useRecipes()

  return (
    <DietScreen
      budget={budget}
      days={days}
      deactivateSheet={deactivateSheet}
      emptyState={emptyState}
      error={error}
      hasDiet={hasDiet}
      header={header}
      isPending={isPending}
      isRefreshing={isRefreshing}
      logFoodActions={logFoodActions}
      macros={macros}
      menuSheet={menuSheet}
      selectedTab={selectedTab}
      timeline={timeline}
      recipes={recipes}
      onTabChange={onTabChange}
      refresh={refresh}
      suggestion={suggestion}
      suggestionSheet={suggestionSheet}
    />
  )
}
