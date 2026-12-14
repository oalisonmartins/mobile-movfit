import { isToday as isDateToday, isTomorrow } from "date-fns"
import { router } from "expo-router"
import { useEffect, useState } from "react"
import { DASHBOARD_QUICK_HYDRATION_AMOUNTS } from "@/constants/hydration"
import { FirstDayItem } from "@/domain/enums/first-day-checklist"
import type { DietMeal } from "@/domain/types/diet"
import { refetchEnabledQueries } from "@/infrastructure/lib/query/refetch-enabled-queries"
import { toast } from "@/infrastructure/lib/toast"
import { TODAY_COPY } from "@/presentation/copies/screens/today"
import { WEEKLY_SUMMARY_COPY } from "@/presentation/copies/screens/weekly-summary"
import { useActiveDiet } from "@/presentation/hooks/data/diet/use-active-diet"
import { useDietMeals } from "@/presentation/hooks/data/diet/use-diet-meals"
import { useCreateHydrationEntry } from "@/presentation/hooks/data/hydration/use-create-hydration-entry"
import { useHydrationProgress } from "@/presentation/hooks/data/hydration/use-hydration-progress"
import { useCreateNutritionEntries } from "@/presentation/hooks/data/nutrition/use-create-nutrition-entries"
import { useNutritionEntries } from "@/presentation/hooks/data/nutrition/use-nutrition-entries"
import { useNutritionProgress } from "@/presentation/hooks/data/nutrition/use-nutrition-progress"
import { useMe } from "@/presentation/hooks/data/user/use-me"
import { useActiveWorkoutPlan } from "@/presentation/hooks/data/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/presentation/hooks/data/workout/use-workout-plan-days"
import { useDailyProgress } from "@/presentation/hooks/use-daily-progress"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useWeekSummaryData } from "@/presentation/hooks/use-week-summary-data"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import { useFirstDayChecklist } from "@/presentation/stores/first-day-checklist"
import { useNotifications } from "@/presentation/stores/notifications"
import { useWeightReminder } from "@/presentation/stores/weight-reminder"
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
import { formatNumber } from "@/utils/numbers/format-number"
import { getConsumedAt } from "@/utils/nutrition/get-consumed-at"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { getWeightReminderOccurrences } from "@/utils/progress/get-weight-reminder-occurrences"
import { formatVolume } from "@/utils/units/format-volume"
import { getFirstName } from "@/utils/user/get-first-name"
import { getInitials } from "@/utils/user/get-initials"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"
import { findTodaySession } from "@/utils/workouts/find-today-session"
import { findWeekSplitDay } from "@/utils/workouts/find-week-split-day"
import { findWorkoutDay } from "@/utils/workouts/find-workout-day"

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
  const unreadNotificationsCount = useNotifications(
    ({ state }) => state.items.filter(item => !item.read).length,
  )
  const nutrition = useNutritionProgress(date)
  const hydration = useHydrationProgress(date)
  const diet = useActiveDiet()
  const dietMeals = useDietMeals(diet.data?.id ?? "")
  const entries = useNutritionEntries(date)
  const plan = useActiveWorkoutPlan()
  const planDays = useWorkoutPlanDays(plan.data?.id ?? "")
  const sessions = useWorkoutHistory()
  const reminderSettings = useWeightReminder(({ state }) => state.settings)
  const createHydrationEntry = useCreateHydrationEntry()
  const createNutritionEntries = useCreateNutritionEntries()
  const [isLoggingMeal, setIsLoggingMeal] = useState(false)
  const { summary: weekSummary } = useWeekSummaryData(0)
  const completedFirstDayItems = useFirstDayChecklist(
    ({ state }) => state.completedItemsByUser[me.id] ?? NO_COMPLETED_ITEMS,
  )
  const completeFirstDayItem = useFirstDayChecklist(
    ({ actions }) => actions.complete,
  )
  const firstDayEligibility = useFirstDayChecklist(
    ({ state }) => state.eligibilityByUser[me.id],
  )
  const setFirstDayEligibility = useFirstDayChecklist(
    ({ actions }) => actions.setEligibility,
  )

  const queries = [
    nutrition,
    hydration,
    diet,
    dietMeals,
    entries,
    plan,
    planDays,
  ]
  const isFirstDayEligibilityPending =
    !firstDayEligibility && (diet.isPending || plan.isPending)
  const isPending =
    nutrition.isPending || hydration.isPending || isFirstDayEligibilityPending
  const error = [nutrition, hydration].find(query => query.isError)?.error
  const isRefreshing = queries.some(query => query.isRefetching)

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
  const consumedHydration = hydration.data?.totalConsumed.amount ?? 0
  const targetHydration = hydration.data?.targetConsumption ?? 0
  const remainingHydration = Math.max(targetHydration - consumedHydration, 0)
  const isHydrationGoalReached = targetHydration > 0 && remainingHydration === 0
  const quickHydrationAmount = DASHBOARD_QUICK_HYDRATION_AMOUNTS[unitSystem][0]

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
    isHydrationGoalReached,
  })

  const hasActiveDiet = Boolean(diet.data)
  const hasLoggedHydration = consumedHydration > 0
  const hasActivePlan = Boolean(plan.data)

  const canResolveFirstDayEligibility =
    !firstDayEligibility &&
    diet.isSuccess &&
    plan.isSuccess &&
    hydration.isSuccess

  useEffect(() => {
    if (!canResolveFirstDayEligibility) {
      return
    }

    const isFirstAccess =
      !hasActiveDiet && !hasActivePlan && !hasLoggedHydration

    setFirstDayEligibility(me.id, isFirstAccess ? "eligible" : "ineligible")
  }, [
    canResolveFirstDayEligibility,
    hasActiveDiet,
    hasActivePlan,
    hasLoggedHydration,
    me.id,
    setFirstDayEligibility,
  ])

  useEffect(() => {
    if (hasActiveDiet) completeFirstDayItem(me.id, "diet")
    if (hasLoggedHydration) completeFirstDayItem(me.id, "hydration")
    if (hasActivePlan) completeFirstDayItem(me.id, "workout")
  }, [
    completeFirstDayItem,
    hasActiveDiet,
    hasLoggedHydration,
    hasActivePlan,
    me.id,
  ])

  const isFirstDayItemDone = (item: FirstDayItem) =>
    completedFirstDayItems.includes(item)
  const isFirstDayFinished =
    firstDayEligibility !== "eligible" ||
    (isFirstDayItemDone("diet") &&
      isFirstDayItemDone("hydration") &&
      isFirstDayItemDone("workout"))

  const nextReminder = reminderSettings.isEnabled
    ? (getWeightReminderOccurrences({
        weekDay: reminderSettings.weekDay,
        startsOn: reminderSettings.startsOn,
        count: 1,
      })[0] ?? null)
    : null

  const describeWorkoutGoal = () => {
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
    hydration: {
      value: formatVolume(consumedHydration, unitSystem),
      description: TODAY_COPY.goals.describeTarget(
        formatVolume(targetHydration, unitSystem),
      ),
      progress: targetHydration > 0 ? consumedHydration / targetHydration : 0,
    },
    workout: describeWorkoutGoal(),
  }

  const addHydration = () => {
    createHydrationEntry.mutate(
      { amount: quickHydrationAmount },
      {
        onSuccess: () =>
          toast.success(
            TODAY_COPY.hydrationAdded(
              formatVolume(quickHydrationAmount, unitSystem),
            ),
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

  const openWorkoutDay = () => {
    if (!workoutDay) {
      router.navigate("/workout")
      return
    }

    router.push({
      pathname: "/workout/day/[id]",
      params: { id: workoutDay.id, planId: plan.data?.id ?? "" },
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

    if (nextAction.kind === "hydration") {
      return {
        kind: nextAction.kind,
        title: TODAY_COPY.nextAction.hydrationTitle,
        description: TODAY_COPY.nextAction.describeHydrationDetails(
          formatVolume(remainingHydration, unitSystem),
        ),
        actionLabel: TODAY_COPY.nextAction.addHydration(
          formatVolume(quickHydrationAmount, unitSystem),
        ),
        isLoading: createHydrationEntry.isPending,
        onPress: addHydration,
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
    hydration: {
      description: isHydrationGoalReached
        ? TODAY_COPY.agenda.hydrationDone
        : TODAY_COPY.agenda.describeHydrationRemaining(
            formatVolume(remainingHydration, unitSystem),
          ),
      isDone: isHydrationGoalReached,
      actionLabel: `+${formatVolume(quickHydrationAmount, unitSystem)}`,
      isAdding: createHydrationEntry.isPending,
      onAdd: addHydration,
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
            key: "diet",
            title: TODAY_COPY.firstDay.diet,
            description: TODAY_COPY.firstDay.dietDescription,
            icon: "utensils" as const,
            area: "diet" as const,
            isDone: isFirstDayItemDone("diet"),
            onPress: () => router.push("/diet/new"),
          },
          {
            key: "hydration",
            title: TODAY_COPY.firstDay.hydration,
            description: TODAY_COPY.firstDay.hydrationDescription,
            icon: "droplet" as const,
            area: "hydration" as const,
            isDone: isFirstDayItemDone("hydration"),
            onPress: () => router.push("/hydration"),
          },
          {
            key: "workout",
            title: TODAY_COPY.firstDay.workout,
            description: TODAY_COPY.firstDay.workoutDescription,
            icon: "dumbbell" as const,
            area: "workout" as const,
            isDone: isFirstDayItemDone("workout"),
            onPress: () => router.push("/workout/generate"),
          },
        ],
      }

  return {
    isPending,
    error,
    isRefreshing,
    refresh: () => refetchEnabledQueries(queries),
    header: {
      initials: getInitials(me.name) || "·",
      progress: dailyProgress.progress,
      dateLabel: `${formatWeekDayName(now)}, ${formatInTimezone(now, "d 'de' MMMM")}`,
      greeting: firstDayChecklist
        ? TODAY_COPY.firstDay.welcome(getFirstName(me.name))
        : `${getGreetingByHour(now)}, ${getFirstName(me.name)}`,
      unreadNotificationsCount,
      onAvatarPress: () => router.push("/profile"),
      onNotificationsPress: () => router.push("/notifications"),
    },
    goals,
    nextAction: describeNextAction(),
    agenda,
    firstDayChecklist,
    weekSummaryLink: weekSummary && {
      title: WEEKLY_SUMMARY_COPY.todayLink.title,
      description: WEEKLY_SUMMARY_COPY.todayLink.describe(
        weekSummary.workout.done,
        weekSummary.workout.planned,
        weekSummary.diet.daysOnTarget,
      ),
      onPress: () => router.push("/weekly-summary"),
    },
    onEatPress: () => router.navigate("/diet"),
    onDrinkPress: () => router.push("/hydration"),
    onTrainPress: () => router.navigate("/workout"),
  }
}

export default useToday
