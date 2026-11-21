import { BookOpen } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { AreaGlow } from "@/components/common/AreaGlow"
import { ConfirmSheet } from "@/components/common/BottomSheet"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/components/common/Feedback"
import { FoodSheet } from "@/components/common/FoodSheet"
import { Screen } from "@/components/common/Layout"
import { CalorieBudget } from "@/components/screens/diet/CalorieBudget"
import { DayPicker } from "@/components/screens/diet/DayPicker"
import { DietActionsSheet } from "@/components/screens/diet/DietActionsSheet"
import { DietEmptyState } from "@/components/screens/diet/DietEmptyState"
import { DietHeader } from "@/components/screens/diet/DietHeader"
import { DietTabs } from "@/components/screens/diet/DietTabs"
import { LogFoodActions } from "@/components/screens/diet/LogFoodActions"
import { MacroRow } from "@/components/screens/diet/MacroRow"
import { MealTimeline } from "@/components/screens/diet/MealTimeline"
import { spacing } from "@/constants/theme"
import { DIET_COPY } from "@/copies/screens/diet"
import type { DietState } from "@/hooks/useDiet"

type Props = DietState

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
  foodSheet,
  actionsSheet,
  deactivateSheet,
}: Props) => {
  const renderToday = () => {
    if (!hasDiet) return <DietEmptyState {...emptyState} />

    return (
      <>
        <CalorieBudget {...budget} />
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
          {timeline.map(({ id, ...meal }) => (
            <MealTimeline.Meal key={id} {...meal} />
          ))}
        </MealTimeline.Root>
      </>
    )
  }

  const renderContent = () => {
    if (isPending) return <ScreenSkeleton cards={3} />
    if (error) return <ErrorState message={error.message} onRetry={refresh} />
    if (selectedTab === "recipes")
      return (
        <EmptyState
          icon={BookOpen}
          tone="success"
          title={DIET_COPY.recipesSoon.title}
          description={DIET_COPY.recipesSoon.description}
        />
      )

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
        <DietHeader {...header} />
        <DietTabs selectedTab={selectedTab} onChange={onTabChange} />
        {renderContent()}
      </Screen>
      <AreaGlow area="diet" />
      {hasDiet ? (
        <>
          <FoodSheet {...foodSheet} />
          <DietActionsSheet {...actionsSheet} />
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
