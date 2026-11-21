import { isToday as isDateToday, isTomorrow } from "date-fns"
import { router } from "expo-router"
import { useEffect, useState } from "react"
import { toast } from "sonner-native"
import { DASHBOARD_QUICK_WATER_AMOUNTS } from "@/constants/hydration"
import { WEEK_DAY_LABELS } from "@/constants/labels"
import { TODAY_COPY } from "@/copies/screens/today"
import { WEEKLY_SUMMARY_COPY } from "@/copies/screens/weekly-summary"
import { useCreateHydrationEntry } from "@/hooks/mutations/hydration/use-create-hydration-entry"
import { useCreateNutritionEntries } from "@/hooks/mutations/nutrition/use-create-nutrition-entries"
import { useActiveDiet } from "@/hooks/queries/diet/use-active-diet"
import { useDietMeals } from "@/hooks/queries/diet/use-diet-meals"
import { useHydrationProgress } from "@/hooks/queries/hydration/use-hydration-progress"
import { useNutritionEntries } from "@/hooks/queries/nutrition/use-nutrition-entries"
import { useNutritionProgress } from "@/hooks/queries/nutrition/use-nutrition-progress"
import { useMe } from "@/hooks/queries/user/use-me"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { useDailyProgress } from "@/hooks/use-daily-progress"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import { useWeekSummaryData } from "@/hooks/useWeeklySummary"
import {
  type FirstDayItem,
  useFirstDayChecklistStore,
} from "@/stores/first-day-checklist"
import { useNotificationsStore } from "@/stores/notifications"
import { useWeightReminder } from "@/stores/weight-reminder"
import type { DietMeal } from "@/types/diet"
import { findNextPlanMeal } from "@/utils/dashboard/find-next-plan-meal"
import { pickNextAction } from "@/utils/dashboard/pick-next-action"
import { formatClockFromSeconds } from "@/utils/dates/format-clock-from-seconds"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { formatTime } from "@/utils/dates/format-time"
import { formatWeekDayName } from "@/utils/dates/format-week-day-name"
import { getGreetingByHour } from "@/utils/dates/get-greeting-by-hour"
import { getSecondsSinceMidnight } from "@/utils/dates/get-seconds-since-midnight"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { getFirstName } from "@/utils/get-first-name"
import { getInitials } from "@/utils/get-initials"
import { formatNumber } from "@/utils/numbers/format-number"
import { getConsumedAt } from "@/utils/nutrition/get-consumed-at"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { getWeightReminderOccurrences } from "@/utils/progress/get-weight-reminder-occurrences"
import { formatVolume } from "@/utils/units/format-volume"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"
import { findNextWorkoutDay } from "@/utils/workouts/find-next-workout-day"
import { findTodaySession } from "@/utils/workouts/find-today-session"
import { findWeekSplitDay } from "@/utils/workouts/find-week-split-day"
import { findWorkoutDay } from "@/utils/workouts/find-workout-day"
import { getYesterdayWeekDay } from "@/utils/workouts/get-yesterday-week-day"

const describeReminderDate = (date: Date) => {
  const time = formatTime(date)

  if (isDateToday(date)) return `${TODAY_COPY.agenda.today}, ${time}`
  if (isTomorrow(date)) return `${TODAY_COPY.agenda.tomorrow}, ${time}`

  return `${formatWeekDayName(date)}, ${time}`
}

const NO_COMPLETED_ITEMS: FirstDayItem[] = []

const sumMealCalories = (meal: DietMeal) =>
  meal.foods.reduce((total, food) => total + food.calories, 0)

const useToday = () => {
  const now = nowInTimezone()
  const date = toApiDate(now)
  const nowInSeconds = getSecondsSinceMidnight(now)
  const { unitSystem } = useUnitSystem()
  const { data: me } = useMe()
  const dailyProgress = useDailyProgress()
  const unreadNotificationsCount = useNotificationsStore(
    state => state.items.filter(item => !item.read).length,
  )
  const nutrition = useNutritionProgress(date)
  const water = useHydrationProgress(date)
  const diet = useActiveDiet()
  const dietMeals = useDietMeals(diet.data?.id ?? "")
  const entries = useNutritionEntries(date)
  const plan = useActiveWorkoutPlan()
  const planDays = useWorkoutPlanDays(plan.data?.id ?? "")
  const sessions = useWorkoutHistory()
  const reminderSettings = useWeightReminder(state => state.settings)
  const createHydrationEntry = useCreateHydrationEntry()
  const createNutritionEntries = useCreateNutritionEntries()
  const [isLoggingMeal, setIsLoggingMeal] = useState(false)
  const { summary: weekSummary } = useWeekSummaryData(0)
  const completedFirstDayItems = useFirstDayChecklistStore(
    state => state.completedItemsByUser[me.id] ?? NO_COMPLETED_ITEMS,
  )
  const hasFirstDayHydrated = useFirstDayChecklistStore(
    state => state.hasHydrated,
  )
  const completeFirstDayItem = useFirstDayChecklistStore(
    state => state.complete,
  )

  const queries = [nutrition, water, diet, dietMeals, entries, plan, planDays]
  const isPending = nutrition.isPending || water.isPending
  const error = [nutrition, water].find(query => query.isError)?.error
  const isRefreshing = queries.some(query => query.isRefetching)

  const refresh = () => {
    for (const query of queries) query.refetch()
  }

  const workoutDay = findWorkoutDay(planDays.data)
  const isWorkoutDay = workoutDay !== undefined && !workoutDay.isRest
  const workoutLetter =
    planDays.data && workoutDay
      ? (findWeekSplitDay(buildWeekSplit(planDays.data), workoutDay.id)
          ?.letter ?? "")
      : ""
  const todaySession =
    workoutDay && isWorkoutDay
      ? findTodaySession(sessions, workoutDay.id, date)
      : null

  const caloriesProgress = pickProgress(nutrition.data, "calories")
  const consumedWater = water.data?.totalConsumed.amount ?? 0
  const targetWater = water.data?.targetConsumption ?? 0
  const remainingWater = Math.max(targetWater - consumedWater, 0)
  const isWaterGoalReached = targetWater > 0 && remainingWater === 0
  const quickWaterAmount = DASHBOARD_QUICK_WATER_AMOUNTS[unitSystem][0]

  const nextMeal = findNextPlanMeal({
    meals: dietMeals.data ?? [],
    entries: entries.data ?? [],
    nowInSeconds,
  })
  const nextAction = pickNextAction({
    nextMeal,
    nowInSeconds,
    pendingWorkoutDay:
      workoutDay && isWorkoutDay && !todaySession ? workoutDay : null,
    isWaterGoalReached,
  })

  const hasLoggedFood = (entries.data?.length ?? 0) > 0
  const hasDrunkWater = consumedWater > 0

  useEffect(() => {
    if (hasLoggedFood) completeFirstDayItem(me.id, "breakfast")
    if (hasDrunkWater) completeFirstDayItem(me.id, "water")
  }, [completeFirstDayItem, hasDrunkWater, hasLoggedFood, me.id])

  const nextWorkoutDay = findNextWorkoutDay(
    planDays.data,
    getYesterdayWeekDay(),
  )
  const nextWorkoutLetter =
    planDays.data && nextWorkoutDay
      ? (findWeekSplitDay(buildWeekSplit(planDays.data), nextWorkoutDay.id)
          ?.letter ?? "")
      : ""
  const isFirstDayItemDone = (item: FirstDayItem) =>
    completedFirstDayItems.includes(item)
  const isFirstDayFinished =
    !hasFirstDayHydrated ||
    (isFirstDayItemDone("breakfast") &&
      isFirstDayItemDone("water") &&
      isFirstDayItemDone("workout"))

  const nextReminder = reminderSettings.isEnabled
    ? (getWeightReminderOccurrences({
        weekDay: reminderSettings.weekDay,
        startsOn: reminderSettings.startsOn,
        count: 1,
      })[0] ?? null)
    : null

  const describeTrainingGoal = () => {
    if (!plan.data) {
      return {
        value: TODAY_COPY.goals.noPlan,
        description: TODAY_COPY.goals.noPlanDescription,
        progress: 0,
      }
    }

    if (!workoutDay || !isWorkoutDay) {
      return {
        value: TODAY_COPY.goals.restDay,
        description: TODAY_COPY.goals.restDayDescription,
        progress: 0,
      }
    }

    return {
      value: todaySession
        ? TODAY_COPY.goals.workoutDone
        : TODAY_COPY.agenda.describeWorkout(workoutLetter),
      description: workoutDay.name,
      progress: todaySession ? 1 : 0,
    }
  }

  const goals = {
    calories: {
      value: formatNumber(caloriesProgress?.consumed ?? 0),
      description: TODAY_COPY.goals.describeTarget(
        `${formatNumber(caloriesProgress?.target ?? 0)} kcal`,
      ),
      progress: caloriesProgress?.progress ?? 0,
    },
    water: {
      value: formatVolume(consumedWater, unitSystem),
      description: TODAY_COPY.goals.describeTarget(
        formatVolume(targetWater, unitSystem),
      ),
      progress: targetWater > 0 ? consumedWater / targetWater : 0,
    },
    training: describeTrainingGoal(),
  }

  const addWater = () => {
    createHydrationEntry.mutate(
      { amount: quickWaterAmount },
      {
        onSuccess: () =>
          toast.success(
            TODAY_COPY.waterAdded(formatVolume(quickWaterAmount, unitSystem)),
          ),
        onError: mutationError => toast.error(mutationError.message),
      },
    )
  }

  const logMeal = async (meal: DietMeal) => {
    if (!diet.data || isLoggingMeal) return

    const consumedAt = getConsumedAt({
      date,
      isToday: true,
      scheduledTimeInSeconds: meal.scheduledTimeInSeconds,
    })

    setIsLoggingMeal(true)

    try {
      await createNutritionEntries.mutateAsync(
        meal.foods.map(food => ({
          foodId: food.foodId,
          amountConsumed: food.amount,
          consumedAt,
          mealId: meal.id,
          dietId: diet.data?.id,
        })),
      )
      toast.success(TODAY_COPY.mealLogged(meal.name))
    } catch (mutationError) {
      if (mutationError instanceof Error) {
        toast.error(mutationError.message)
      }
    } finally {
      setIsLoggingMeal(false)
    }
  }

  const openNextWorkoutDay = () => {
    completeFirstDayItem(me.id, "workout")

    if (!nextWorkoutDay) {
      router.navigate("/workout")
      return
    }

    router.push({
      pathname: "/workout/day/[id]",
      params: { id: nextWorkoutDay.id },
    })
  }

  const openWorkoutDay = () => {
    if (!workoutDay) {
      router.navigate("/workout")
      return
    }

    router.push({
      pathname: "/workout/day/[id]",
      params: { id: workoutDay.id },
    })
  }

  const describeNextAction = () => {
    if (nextAction.kind === "meal") {
      const { meal } = nextAction

      return {
        kind: nextAction.kind,
        title: TODAY_COPY.nextAction.describeMeal(
          meal.name,
          formatClockFromSeconds(meal.scheduledTimeInSeconds),
        ),
        description: TODAY_COPY.nextAction.describeMealDetails(
          meal.foods.length,
          formatNumber(sumMealCalories(meal)),
        ),
        actionLabel: TODAY_COPY.nextAction.logMeal(meal.name),
        isLoading: isLoggingMeal,
        onPress: () => logMeal(meal),
      }
    }

    if (nextAction.kind === "workout") {
      return {
        kind: nextAction.kind,
        title: TODAY_COPY.nextAction.describeWorkout(
          workoutLetter,
          nextAction.workoutDay.name,
        ),
        description: TODAY_COPY.nextAction.workoutDetails,
        actionLabel: TODAY_COPY.nextAction.startWorkout,
        isLoading: false,
        onPress: openWorkoutDay,
      }
    }

    if (nextAction.kind === "water") {
      return {
        kind: nextAction.kind,
        title: TODAY_COPY.nextAction.waterTitle,
        description: TODAY_COPY.nextAction.describeWaterDetails(
          formatVolume(remainingWater, unitSystem),
        ),
        actionLabel: TODAY_COPY.nextAction.addWater(
          formatVolume(quickWaterAmount, unitSystem),
        ),
        isLoading: createHydrationEntry.isPending,
        onPress: addWater,
      }
    }

    return {
      kind: nextAction.kind,
      title: TODAY_COPY.nextAction.doneTitle,
      description: TODAY_COPY.nextAction.doneDetails,
      actionLabel: null,
      isLoading: false,
      onPress: () => undefined,
    }
  }

  const agenda = {
    water: {
      description: isWaterGoalReached
        ? TODAY_COPY.agenda.waterDone
        : TODAY_COPY.agenda.describeWaterRemaining(
            formatVolume(remainingWater, unitSystem),
          ),
      isDone: isWaterGoalReached,
      actionLabel: `+${formatVolume(quickWaterAmount, unitSystem)}`,
      isAdding: createHydrationEntry.isPending,
      onAdd: addWater,
    },
    workout:
      workoutDay && isWorkoutDay
        ? {
            title: TODAY_COPY.agenda.describeWorkout(workoutLetter),
            description: todaySession?.completedAt
              ? TODAY_COPY.agenda.describeWorkoutDone(
                  formatTime(todaySession.completedAt),
                )
              : TODAY_COPY.agenda.workoutPending,
            isDone: todaySession !== null,
            actionLabel: TODAY_COPY.agenda.startWorkout,
            onStart: openWorkoutDay,
          }
        : null,
    weight: {
      description: nextReminder
        ? describeReminderDate(nextReminder)
        : TODAY_COPY.agenda.weightOff,
      onPress: () => router.navigate("/progress"),
    },
  }

  const firstDayChecklist = isFirstDayFinished
    ? null
    : {
        items: [
          {
            key: "breakfast",
            title: TODAY_COPY.firstDay.breakfast,
            description: TODAY_COPY.firstDay.breakfastDescription,
            icon: "utensils" as const,
            area: "diet" as const,
            isDone: isFirstDayItemDone("breakfast"),
            onPress: () => router.navigate("/diet"),
          },
          {
            key: "water",
            title: TODAY_COPY.firstDay.water,
            description: TODAY_COPY.firstDay.describeWater(
              formatVolume(quickWaterAmount, unitSystem),
            ),
            icon: "droplet" as const,
            area: "water" as const,
            isDone: isFirstDayItemDone("water"),
            onPress: addWater,
          },
          {
            key: "workout",
            title: nextWorkoutDay
              ? TODAY_COPY.firstDay.describeWorkout(
                  WEEK_DAY_LABELS[nextWorkoutDay.weekDay]
                    .replace("-feira", "")
                    .toLowerCase(),
                )
              : TODAY_COPY.firstDay.workoutFallback,
            description: nextWorkoutDay
              ? TODAY_COPY.firstDay.describeWorkoutDetails(
                  nextWorkoutLetter,
                  nextWorkoutDay.name,
                )
              : TODAY_COPY.firstDay.workoutFallbackDescription,
            icon: "dumbbell" as const,
            area: "workout" as const,
            isDone: isFirstDayItemDone("workout"),
            onPress: openNextWorkoutDay,
          },
        ],
      }

  return {
    isPending,
    error,
    isRefreshing,
    refresh,
    header: {
      initials: getInitials(me.name ?? "") || "·",
      progress: dailyProgress.progress,
      dateLabel: `${formatWeekDayName(now)}, ${formatInTimezone(now, "d 'de' MMMM")}`,
      greeting: firstDayChecklist
        ? TODAY_COPY.firstDay.welcome(getFirstName(me.name ?? ""))
        : `${getGreetingByHour(now)}, ${getFirstName(me.name ?? "")}`,
      unreadNotificationsCount,
      onAvatarPress: () => router.push("/profile"),
      onNotificationsPress: () => router.push("/notifications"),
    },
    goals,
    nextAction: describeNextAction(),
    agenda,
    firstDayChecklist,
    weekSummaryLink: weekSummary
      ? {
          title: WEEKLY_SUMMARY_COPY.todayLink.title,
          description: WEEKLY_SUMMARY_COPY.todayLink.describe(
            weekSummary.workout.done,
            weekSummary.workout.planned,
            weekSummary.diet.daysOnTarget,
          ),
          onPress: () => router.push("/weekly-summary"),
        }
      : null,
    onEatPress: () => router.navigate("/diet"),
    onDrinkPress: () => router.push("/hydration"),
    onTrainPress: () => router.navigate("/workout"),
  }
}

export type TodayState = ReturnType<typeof useToday>

export default useToday
