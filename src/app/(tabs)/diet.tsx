import * as Haptics from "expo-haptics"
import { router } from "expo-router"
import { History, Salad, UtensilsCrossed } from "lucide-react-native"
import { useState } from "react"
import { View } from "react-native"
import { toast } from "sonner-native"
import { AppTopbar } from "@/components/common/AppTopbar"
import { ConfirmSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/components/common/Feedback"
import { type FoodSelection, FoodSheet } from "@/components/common/FoodSheet"
import { ListRow, PageHeader, Screen } from "@/components/common/Layout"
import { Panel } from "@/components/common/Panel"
import { PlanHeaderActions } from "@/components/common/PlanHeaderActions"
import { CalorieBudget } from "@/components/screens/diet/CalorieBudget"
import { DayPicker } from "@/components/screens/diet/DayPicker"
import { DietActionsSheet } from "@/components/screens/diet/DietActionsSheet"
import { Meal } from "@/components/screens/diet/Meal"
import { PlanTotals } from "@/components/screens/diet/PlanTotals"
import { useDeactivateDiet } from "@/hooks/mutations/diet/use-deactive-diet"
import { useCreateNutritionEntries } from "@/hooks/mutations/nutrition/use-create-nutrition-entries"
import { useCreateNutritionEntry } from "@/hooks/mutations/nutrition/use-create-nutrition-entry"
import { useActiveDiet } from "@/hooks/queries/diet/use-active-diet"
import { useDietMeals } from "@/hooks/queries/diet/use-diet-meals"
import { useDietPreference } from "@/hooks/queries/diet/use-diet-preference"
import { useNutritionEntries } from "@/hooks/queries/nutrition/use-nutrition-entries"
import { useNutritionProgress } from "@/hooks/queries/nutrition/use-nutrition-progress"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { getEntryOrderKey, useMealLayoutStore } from "@/stores/meal-layout"
import { useRecentFoodsStore } from "@/stores/recent-foods"
import type { DietMeal, DietMealFood } from "@/types/diet"
import { capitalize } from "@/utils/capitalize"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { getRecentDays } from "@/utils/dates/get-recent-days"
import { getSecondsSinceMidnight } from "@/utils/dates/get-seconds-since-midnight"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { toApiDate } from "@/utils/dates/to-api-date"
import { getMealStatuses } from "@/utils/meals/get-meal-statuses"
import { moveItem } from "@/utils/move-item"
import { getConsumedAt } from "@/utils/nutrition/get-consumed-at"
import { sortEntriesByOrder } from "@/utils/nutrition/sort-entries-by-order"
import { fromGrams } from "@/utils/units/from-grams"

const RECENT_DAYS_COUNT = 7

const WEEK_DAY_LABEL_LENGTH = 3

interface FoodSheetState {
  isOpen: boolean
  mealId?: string
}

interface LogPlannedFoodsInput {
  meal: DietMeal
  foods: DietMealFood[]
}

const describeSelectedDate = (date: string, isToday: boolean) => {
  const label = capitalize(
    formatInTimezone(parseApiDate(date), "EEEE, d 'de' MMMM"),
  )

  return isToday ? `Hoje · ${label}` : label
}

const toErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Não foi possível registrar"

export const DietScreen = () => {
  const now = nowInTimezone()
  const today = toApiDate(now)
  const recentDays = getRecentDays(RECENT_DAYS_COUNT, now)
  const [selectedDate, setSelectedDate] = useState(today)
  const isToday = selectedDate === today

  const { unitSystem } = useUnitSystem()
  const diet = useActiveDiet()
  const dietMeals = useDietMeals(diet.data?.id ?? "")
  const preference = useDietPreference()
  const progress = useNutritionProgress(selectedDate)
  const entries = useNutritionEntries(selectedDate)
  const addEntry = useCreateNutritionEntry()
  const addEntries = useCreateNutritionEntries()
  const deactivate = useDeactivateDiet()
  const addRecentFood = useRecentFoodsStore(state => state.add)
  const collapsedMealIds = useMealLayoutStore(state => state.collapsedMealIds)
  const entryOrders = useMealLayoutStore(state => state.entryOrders)
  const toggleMealCollapsed = useMealLayoutStore(
    state => state.toggleMealCollapsed,
  )
  const setEntryOrder = useMealLayoutStore(state => state.setEntryOrder)
  const [foodSheet, setFoodSheet] = useState<FoodSheetState>({ isOpen: false })
  const [loggingMealId, setLoggingMealId] = useState<string | null>(null)
  const [isDeactivateOpen, setIsDeactivateOpen] = useState(false)
  const [isActionsOpen, setIsActionsOpen] = useState(false)
  const [isDeactivateRequested, setIsDeactivateRequested] = useState(false)

  const queries = [diet, dietMeals, preference, progress, entries]
  const isRefreshing = queries.some(query => query.isRefetching)

  const refetch = () => {
    for (const query of queries) query.refetch()
  }

  if (diet.isPending || preference.isPending) {
    return (
      <Screen header={<AppTopbar />}>
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (diet.isError || preference.isError) {
    return (
      <Screen
        header={<AppTopbar />}
        onRefresh={refetch}
        refreshing={isRefreshing}
      >
        <ErrorState
          message={(diet.error ?? preference.error)?.message}
          onRetry={refetch}
        />
      </Screen>
    )
  }

  if (!diet.data) {
    return (
      <Screen
        header={<AppTopbar />}
        onRefresh={refetch}
        refreshing={isRefreshing}
      >
        <PageHeader
          title="Dieta"
          subtitle={`${preference.data.mealsPerDay} refeições por dia`}
        />
        <EmptyState
          icon={Salad}
          tone="success"
          title="Monte sua dieta para acompanhar as refeições do dia"
          description="Suas metas já estão calculadas. Organize as refeições e os alimentos — o resto a gente acompanha."
          actionLabel="Configurar minha dieta"
          onAction={() => router.navigate("/diet/new")}
        />
        <Panel.Root>
          <View>
            <ListRow
              isFirst
              icon={History}
              label="Minhas dietas"
              onPress={() => router.navigate("/diet/history")}
            />
          </View>
        </Panel.Root>
      </Screen>
    )
  }

  const activeDiet = diet.data
  const dayEntries = entries.data ?? []
  const meals = dietMeals.data ?? []
  const mealStatuses = getMealStatuses({
    meals,
    entries: dayEntries,
    isToday,
    nowInSeconds: getSecondsSinceMidnight(now),
  })
  const loggedMealsCount = meals.filter(meal =>
    dayEntries.some(entry => entry.mealId === meal.id),
  ).length

  const getMealEntries = (mealId: string) =>
    sortEntriesByOrder(
      dayEntries.filter(entry => entry.mealId === mealId),
      entryOrders[getEntryOrderKey(selectedDate, mealId)],
    )

  const reorderMealEntries = (mealId: string, from: number, to: number) => {
    const entryIds = getMealEntries(mealId).map(entry => entry.id)

    setEntryOrder({
      orderKey: getEntryOrderKey(selectedDate, mealId),
      entryIds: moveItem({ items: entryIds, from, to }),
    })
  }

  const logPlannedFoods = async ({ meal, foods }: LogPlannedFoodsInput) => {
    const consumedAt = getConsumedAt({
      date: selectedDate,
      isToday,
      scheduledTimeInSeconds: meal.scheduledTimeInSeconds,
    })

    setLoggingMealId(meal.id)

    try {
      await addEntries.mutateAsync(
        foods.map(food => ({
          foodId: food.foodId,
          amountConsumed: food.amount,
          consumedAt,
          mealId: meal.id,
          dietId: activeDiet.id,
        })),
      )
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      toast.success(
        foods.length === 1
          ? `${foods[0].name} registrado`
          : `${meal.name} registrado como planejado`,
      )
    } catch (error) {
      toast.error(toErrorMessage(error))
    } finally {
      setLoggingMealId(null)
    }
  }

  const addFood = ({ food, grams, mealId }: FoodSelection) => {
    const meal = meals.find(item => item.id === mealId)

    addEntry.mutate(
      {
        foodId: food.id,
        amountConsumed: fromGrams(grams, unitSystem),
        consumedAt: getConsumedAt({
          date: selectedDate,
          isToday,
          scheduledTimeInSeconds: meal?.scheduledTimeInSeconds,
        }),
        mealId,
        dietId: activeDiet.id,
      },
      {
        onSuccess: () => {
          addRecentFood({ food, grams })
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
          toast.success(`${food.name} adicionado`)
          setFoodSheet({ isOpen: false })
        },
        onError: error => toast.error(error.message),
      },
    )
  }

  return (
    <Screen
      header={<AppTopbar />}
      onRefresh={refetch}
      refreshing={isRefreshing}
    >
      <PageHeader
        title={activeDiet.name || "Minha dieta"}
        subtitle={describeSelectedDate(selectedDate, isToday)}
        trailing={
          <PlanHeaderActions
            editLabel="Editar dieta"
            moreLabel="Mais opções da dieta"
            onEdit={() => router.navigate("/diet/edit")}
            onMore={() => setIsActionsOpen(true)}
          />
        }
        actions={
          <Button
            label="Registrar alimento"
            icon={UtensilsCrossed}
            size="sm"
            onPress={() => setFoodSheet({ isOpen: true })}
          />
        }
      />

      <DayPicker.Root>
        {recentDays.map(day => {
          const date = toApiDate(day)

          return (
            <DayPicker.Day
              key={date}
              weekDay={capitalize(
                formatInTimezone(day, "EEEE").slice(0, WEEK_DAY_LABEL_LENGTH),
              )}
              dayOfMonth={formatInTimezone(day, "d")}
              accessibilityLabel={describeSelectedDate(date, date === today)}
              isSelected={date === selectedDate}
              isToday={date === today}
              onPress={() => setSelectedDate(date)}
            />
          )
        })}
      </DayPicker.Root>

      <CalorieBudget.Root progress={progress.data}>
        <CalorieBudget.Summary
          loggedMealsCount={loggedMealsCount}
          mealsCount={meals.length}
        />
        <CalorieBudget.Macros />
        <CalorieBudget.Nutrients />
      </CalorieBudget.Root>

      {meals.map(meal => (
        <Meal.Root
          key={meal.id}
          meal={meal}
          entries={getMealEntries(meal.id)}
          status={mealStatuses.get(meal.id) ?? "upcoming"}
          isLogging={loggingMealId === meal.id}
          isCollapsed={collapsedMealIds.includes(meal.id)}
          onToggleCollapsed={() => toggleMealCollapsed(meal.id)}
          onReorderEntries={(from, to) => reorderMealEntries(meal.id, from, to)}
          onAddFood={() => setFoodSheet({ isOpen: true, mealId: meal.id })}
          onLogPlannedFoods={foods => logPlannedFoods({ meal, foods })}
        >
          <Meal.Header />
          <Meal.Body>
            <Meal.Entries />
            <Meal.Planned />
            <Meal.AddFood />
          </Meal.Body>
        </Meal.Root>
      ))}

      <PlanTotals.Root diet={activeDiet} progress={progress.data}>
        <PlanTotals.Header />
        <PlanTotals.Rows />
      </PlanTotals.Root>

      <DietActionsSheet
        visible={isActionsOpen}
        dietName={activeDiet.name || "Minha dieta"}
        onClose={() => setIsActionsOpen(false)}
        onDeactivate={() => {
          setIsDeactivateRequested(true)
          setIsActionsOpen(false)
        }}
        onDismiss={() => {
          if (!isDeactivateRequested) return

          setIsDeactivateRequested(false)
          setIsDeactivateOpen(true)
        }}
      />

      <FoodSheet
        visible={foodSheet.isOpen}
        onClose={() => setFoodSheet({ isOpen: false })}
        meals={meals}
        initialMealId={foodSheet.mealId}
        loading={addEntry.isPending}
        description={
          isToday
            ? undefined
            : `Registrando em ${describeSelectedDate(selectedDate, false)}`
        }
        onConfirm={addFood}
      />

      <ConfirmSheet
        visible={isDeactivateOpen}
        onClose={() => setIsDeactivateOpen(false)}
        title="Desativar a dieta atual?"
        description="Você deixa de acompanhar as refeições desta dieta. Suas metas continuam calculadas e você pode montar outra quando quiser."
        confirmLabel="Desativar"
        destructive
        loading={deactivate.isPending}
        onConfirm={() =>
          deactivate.mutate(undefined, {
            onSuccess: () => {
              setIsDeactivateOpen(false)
              toast.success("Dieta desativada")
            },
            onError: error => toast.error(error.message),
          })
        }
      />
    </Screen>
  )
}

export default DietScreen
