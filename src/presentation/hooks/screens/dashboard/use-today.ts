import { isToday as isDateToday, isTomorrow } from "date-fns"
import { router } from "expo-router"
import { useEffect, useState } from "react"
import { FirstDayItem } from "@/application/adapters/first-day-checklist"
import { pickProgress } from "@/application/adapters/nutrition"
import {
  buildWeekSplit,
  findWeekSplitDay,
} from "@/application/adapters/workout"
import { formatInTimezone } from "@/application/helpers/dates/format-in-timezone"
import { formatTime } from "@/application/helpers/dates/format-time"
import { formatWeekDayName } from "@/application/helpers/dates/format-week-day-name"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { getConsumedAt } from "@/application/helpers/nutrition/get-consumed-at"
import { getWeightReminderOccurrences } from "@/application/helpers/progress/get-weight-reminder-occurrences"
import { formatVolume } from "@/application/helpers/units/format-volume"
import { findTodaySession } from "@/application/helpers/workouts/find-today-session"
import { findWorkoutDay } from "@/application/helpers/workouts/find-workout-day"
import { useGetActiveDiet } from "@/application/hooks/data/diet/use-get-active-diet"
import { useGetDietMeals } from "@/application/hooks/data/diet/use-get-diet-meals"
import { useCreateHydrationEntry } from "@/application/hooks/data/hydration/use-create-hydration-entry"
import { useGetHydrationProgress } from "@/application/hooks/data/hydration/use-get-hydration-progress"
import { useCreateNutritionEntries } from "@/application/hooks/data/nutrition/use-create-nutrition-entries"
import { useGetNutritionEntries } from "@/application/hooks/data/nutrition/use-get-nutrition-entries"
import { useGetNutritionProgress } from "@/application/hooks/data/nutrition/use-get-nutrition-progress"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"
import { useGetActiveWorkoutPlan } from "@/application/hooks/data/workout/use-get-active-workout-plan"
import { useGetWorkoutPlanDays } from "@/application/hooks/data/workout/use-get-workout-plan-days"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { refetchEnabledQueries } from "@/application/lib/query/refetch-enabled-queries"
import { useNotifications } from "@/application/stores/notifications"
import { useWeightReminder } from "@/application/stores/weight-reminder"
import { DASHBOARD_QUICK_HYDRATION_AMOUNTS } from "@/presentation/constants/hydration"
import { LOG_ENTRIES_COPY } from "@/presentation/copies/nutrition/log-entries"
import { TODAY_COPY } from "@/presentation/copies/screens/today"
import { WEEKLY_SUMMARY_COPY } from "@/presentation/copies/screens/weekly-summary"
import { findNextPlanMeal } from "@/presentation/helpers/dashboard/find-next-plan-meal"
import { pickNextAction } from "@/presentation/helpers/dashboard/pick-next-action"
import { getGreetingByHour } from "@/presentation/helpers/dates/get-greeting-by-hour"
import { useDailyProgress } from "@/presentation/hooks/use-daily-progress"
import { useWeekSummaryData } from "@/presentation/hooks/use-week-summary-data"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import { useFirstDayChecklist } from "@/presentation/stores/first-day-checklist"
import type { DietMeal } from "@/shared/contracts/diet"
import { formatClockFromSeconds } from "@/shared/helpers/dates/format-clock-from-seconds"
import { getSecondsSinceMidnight } from "@/shared/helpers/dates/get-seconds-since-midnight"
import { getFirstName } from "@/shared/helpers/user/get-first-name"
import { getInitials } from "@/shared/helpers/user/get-initials"
import { toast } from "@/shared/lib/toast"

function describeReminderDate(date: Date) {
  const time = formatTime(date)

  if (isDateToday(date)) {
    return `${TODAY_COPY.agenda.today}, ${time}`
  }
  if (isTomorrow(date)) {
    return `${TODAY_COPY.agenda.tomorrow}, ${time}`
  }

  return `${formatWeekDayName(date)}, ${time}`
}

const NO_COMPLETED_ITEMS: FirstDayItem[] = []

function sumMealCalories(meal: DietMeal) {
  return meal.foods.reduce((total, food) => {
    return total + food.calories
  }, 0)
}

export function useToday() {
  const now = nowInTimezone()
  const date = toApiDate(now)
  const nowInSeconds = getSecondsSinceMidnight(now)
  const { unitSystem } = useUnitSystem()
  const { data: me } = useGetMe()
  const dailyProgress = useDailyProgress()
  const unreadNotificationsCount = useNotifications(({ state }) => {
    return state.items.filter(item => {
      return !item.read
    }).length
  })
  const nutrition = useGetNutritionProgress(date)
  const hydration = useGetHydrationProgress(date)
  const diet = useGetActiveDiet()
  const dietMeals = useGetDietMeals(diet.data?.id ?? "")
  const entries = useGetNutritionEntries(date)
  const plan = useGetActiveWorkoutPlan()
  const planDays = useGetWorkoutPlanDays(plan.data?.id ?? "")
  const sessions = useWorkoutHistory()
  const reminderSettings = useWeightReminder(({ state }) => {
    return state.settings
  })
  const createHydrationEntry = useCreateHydrationEntry()
  const createNutritionEntries = useCreateNutritionEntries(
    LOG_ENTRIES_COPY.describePartialLog,
  )
  const [isLoggingMeal, setIsLoggingMeal] = useState(false)
  const { summary: weekSummary } = useWeekSummaryData(0)
  const completedFirstDayItems = useFirstDayChecklist(({ state }) => {
    return state.completedItemsByUser[me.id] ?? NO_COMPLETED_ITEMS
  })
  const completeFirstDayItem = useFirstDayChecklist(({ actions }) => {
    return actions.complete
  })
  const firstDayEligibility = useFirstDayChecklist(({ state }) => {
    return state.eligibilityByUser[me.id]
  })
  const setFirstDayEligibility = useFirstDayChecklist(({ actions }) => {
    return actions.setEligibility
  })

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
  const error = [nutrition, hydration].find(query => {
    return query.isError
  })?.error
  const isRefreshing = queries.some(query => {
    return query.isRefetching
  })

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
    if (hasActiveDiet) {
      completeFirstDayItem(me.id, "diet")
    }
    if (hasLoggedHydration) {
      completeFirstDayItem(me.id, "hydration")
    }
    if (hasActivePlan) {
      completeFirstDayItem(me.id, "workout")
    }
  }, [
    completeFirstDayItem,
    hasActiveDiet,
    hasLoggedHydration,
    hasActivePlan,
    me.id,
  ])

  function isFirstDayItemDone(item: FirstDayItem) {
    return completedFirstDayItems.includes(item)
  }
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

  function describeWorkoutGoal() {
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

  function addHydration() {
    createHydrationEntry.mutate(
      { amount: quickHydrationAmount },
      {
        onSuccess: () => {
          return toast.success(
            TODAY_COPY.hydrationAdded(
              formatVolume(quickHydrationAmount, unitSystem),
            ),
          )
        },
        onError: mutationError => {
          return toast.error(mutationError.message)
        },
      },
    )
  }

  async function logMeal(meal: DietMeal) {
    if (!diet.data || isLoggingMeal) {
      return
    }

    const consumedAt = getConsumedAt({
      date,
      isToday: true,
      scheduledTimeInSeconds: meal.scheduledTimeInSeconds,
    })

    setIsLoggingMeal(true)

    try {
      await createNutritionEntries.mutateAsync(
        meal.foods.map(food => {
          return {
            foodId: food.foodId,
            amountConsumed: food.amount,
            consumedAt,
            mealId: meal.id,
            dietId: diet.data?.id,
          }
        }),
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

  function openWorkoutDay() {
    if (!workoutDay) {
      router.navigate("/workout-plan")
      return
    }

    router.push({
      pathname: "/workout/day/[id]",
      params: { id: workoutDay.id, planId: plan.data?.id ?? "" },
    })
  }

  function describeNextAction() {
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
        onPress: () => {
          return logMeal(meal)
        },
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
      onPress: () => {
        return undefined
      },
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
      onPress: () => {
        router.navigate("/progress")
      },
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
            onPress: () => {
              router.push("/diets/new")
            },
          },
          {
            key: "hydration",
            title: TODAY_COPY.firstDay.hydration,
            description: TODAY_COPY.firstDay.hydrationDescription,
            icon: "droplet" as const,
            area: "hydration" as const,
            isDone: isFirstDayItemDone("hydration"),
            onPress: () => {
              router.push("/hydration")
            },
          },
          {
            key: "workout",
            title: TODAY_COPY.firstDay.workout,
            description: TODAY_COPY.firstDay.workoutDescription,
            icon: "dumbbell" as const,
            area: "workout" as const,
            isDone: isFirstDayItemDone("workout"),
            onPress: () => {
              router.push("/workout/generate")
            },
          },
        ],
      }

  return {
    isPending,
    error,
    isRefreshing,
    refresh: () => {
      return refetchEnabledQueries(queries)
    },
    header: {
      initials: getInitials(me.name) || "·",
      progress: dailyProgress.progress,
      dateLabel: `${formatWeekDayName(now)}, ${formatInTimezone(now, "d 'de' MMMM")}`,
      greeting: firstDayChecklist
        ? TODAY_COPY.firstDay.welcome(getFirstName(me.name))
        : `${getGreetingByHour(now)}, ${getFirstName(me.name)}`,
      unreadNotificationsCount,
      onAvatarPress: () => {
        router.push("/profile")
      },
      onNotificationsPress: () => {
        router.push("/notifications")
      },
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
      onPress: () => {
        router.push("/weekly-summary")
      },
    },
    onEatPress: () => {
      router.navigate("/active-diet")
    },
    onDrinkPress: () => {
      router.push("/hydration")
    },
    onTrainPress: () => {
      router.navigate("/workout-plan")
    },
  }
}
