import * as Haptics from "expo-haptics"
import { type Href, router } from "expo-router"
import { useState } from "react"
import { useUnistyles } from "react-native-unistyles"
import type { MealStatus } from "@/application/adapters/diet"
import {
  getEntryOrderKey,
  getMealStatuses,
  MEAL_TEMPLATES,
} from "@/application/adapters/diet"
import { getDayCalorieDelta } from "@/application/adapters/macro-target"
import {
  pickProgress,
  sortEntriesByOrder,
} from "@/application/adapters/nutrition"
import { IS_BARCODE_LOOKUP_ENABLED } from "@/application/constants/features"
import { formatInTimezone } from "@/application/helpers/dates/format-in-timezone"
import { getRecentDays } from "@/application/helpers/dates/get-recent-days"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { parseApiDate } from "@/application/helpers/dates/parse-api-date"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { getConsumedAt } from "@/application/helpers/nutrition/get-consumed-at"
import { formatFoodAmount } from "@/application/helpers/units/format-food-amount"
import { useDeactivateDiet } from "@/application/hooks/data/diet/use-deactive-diet"
import { useGetActiveDiet } from "@/application/hooks/data/diet/use-get-active-diet"
import { useGetDietMeals } from "@/application/hooks/data/diet/use-get-diet-meals"
import { useGetDietPreference } from "@/application/hooks/data/diet/use-get-diet-preference"
import { useGetDiets } from "@/application/hooks/data/diet/use-get-diets"
import { useGetMacroTarget } from "@/application/hooks/data/macro-target/use-get-macro-target"
import { useCreateNutritionEntries } from "@/application/hooks/data/nutrition/use-create-nutrition-entries"
import { useGetNutritionEntries } from "@/application/hooks/data/nutrition/use-get-nutrition-entries"
import { useGetNutritionLoggedDays } from "@/application/hooks/data/nutrition/use-get-nutrition-logged-days"
import { useGetNutritionProgress } from "@/application/hooks/data/nutrition/use-get-nutrition-progress"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { refetchEnabledQueries } from "@/application/lib/query/refetch-enabled-queries"
import { LOG_ENTRIES_COPY } from "@/presentation/copies/nutrition/log-entries"
import { DIET_COPY } from "@/presentation/copies/screens/diet"
import { pickMealIcon } from "@/presentation/helpers/meals/pick-meal-icon"
import { useDailyProgress } from "@/presentation/hooks/use-daily-progress"
import { useMacroTargetSuggestion } from "@/presentation/hooks/use-macro-target-suggestion"
import { useMealEntryOrder } from "@/presentation/stores/meal-entry-order"
import { MealTimelineTone } from "@/presentation/types/meal-timeline"
import type { DietMeal } from "@/shared/contracts/diet"
import { DietTab } from "@/shared/contracts/diet"
import type { NutritionEntry } from "@/shared/contracts/nutrition"
import { capitalize } from "@/shared/helpers/capitalize"
import { formatClockFromSeconds } from "@/shared/helpers/dates/format-clock-from-seconds"
import { getSecondsSinceMidnight } from "@/shared/helpers/dates/get-seconds-since-midnight"
import { getInitials } from "@/shared/helpers/user/get-initials"
import { toast } from "@/shared/lib/toast"

const RECENT_DAYS_COUNT = 7
const WEEK_DAY_LABEL_LENGTH = 3

const MEAL_TONES: Record<MealStatus, MealTimelineTone> = {
  done: "logged",
  partial: "logged",
  current: "next",
  next: "next",
  upcoming: "upcoming",
  missed: "missed",
}

const MACROS = [
  { key: "proteins", colorKey: "protein" },
  { key: "carbohydrates", colorKey: "carbs" },
  { key: "fats", colorKey: "fat" },
] as const

const MACRO_FRACTION_DIGITS = 1

function formatGrams(value: number | null) {
  return `${formatNumber(value ?? 0, MACRO_FRACTION_DIGITS)} g`
}

function sumPlannedCalories(meal: DietMeal) {
  return meal.foods.reduce((total, food) => {
    return total + food.calories
  }, 0)
}

function sumLoggedCalories(entries: NutritionEntry[]) {
  return entries.reduce((total, entry) => {
    return total + entry.macros.calories
  }, 0)
}

function describeMealStatus(
  status: MealStatus,
  plannedCalories: number,
  entriesCount: number,
) {
  const { mealStatus } = DIET_COPY

  if (status === "done" || status === "partial") {
    return mealStatus.describeLogged(entriesCount)
  }
  if (plannedCalories === 0) {
    return mealStatus.noPlan
  }

  const calories = formatNumber(plannedCalories)

  if (status === "next") {
    return mealStatus.describeNext(calories)
  }
  if (status === "current") {
    return mealStatus.describeCurrent(calories)
  }
  if (status === "missed") {
    return mealStatus.describeMissed(calories)
  }

  return mealStatus.describePlanned(calories)
}

function describeDate(date: string, isToday: boolean) {
  const label = capitalize(
    formatInTimezone(parseApiDate(date), "EEEE, d 'de' MMMM"),
  )

  return isToday ? `${DIET_COPY.todayPrefix} · ${label}` : label
}

export function useDiet() {
  const {
    theme: { colors },
  } = useUnistyles()
  const now = nowInTimezone()
  const today = toApiDate(now)
  const recentDays = getRecentDays(RECENT_DAYS_COUNT, now)
  const firstRecentDay = toApiDate(recentDays[0])
  const [selectedDate, setSelectedDate] = useState(today)
  const [selectedTab, setSelectedTab] = useState<DietTab>("today")
  const [loggingMealId, setLoggingMealId] = useState<string | null>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDeactivateOpen, setIsDeactivateOpen] = useState(false)
  const [isDeactivateRequested, setIsDeactivateRequested] = useState(false)
  const isToday = selectedDate === today

  const { data: me } = useGetMe()
  const dailyProgress = useDailyProgress()
  const diet = useGetActiveDiet()
  const diets = useGetDiets()
  const dietMeals = useGetDietMeals(diet.data?.id ?? "")
  const preference = useGetDietPreference()
  const progress = useGetNutritionProgress(selectedDate)
  const macroTarget = useGetMacroTarget()
  const suggestion = useMacroTargetSuggestion()
  const entries = useGetNutritionEntries(selectedDate)
  const { unitSystem } = useUnitSystem()
  const entryOrders = useMealEntryOrder(({ state }) => {
    return state.entryOrders
  })
  const setEntryOrder = useMealEntryOrder(({ actions }) => {
    return actions.setEntryOrder
  })
  const [expandedMealIds, setExpandedMealIds] = useState<string[]>([])
  const loggedDays = useGetNutritionLoggedDays(firstRecentDay, today)
  const createEntries = useCreateNutritionEntries(
    LOG_ENTRIES_COPY.describePartialLog,
  )
  const deactivate = useDeactivateDiet()

  const queries = [diet, dietMeals, preference, progress, entries, loggedDays]
  const isRefreshing = queries.some(query => {
    return query.isRefetching
  })

  const activeDiet = diet.data ?? null
  const dietName = activeDiet?.name || DIET_COPY.defaultDietName
  const meals = dietMeals.data ?? []
  const dayEntries = entries.data ?? []
  const calories = pickProgress(progress.data, "calories")
  const calorieTarget = calories?.target ?? 0
  const caloriesConsumed = calories?.consumed ?? 0
  const caloriesRemaining = calorieTarget - caloriesConsumed
  const isOver = caloriesRemaining < 0
  const remainingValue = formatNumber(Math.abs(caloriesRemaining))
  const remainingLabel = isOver ? DIET_COPY.over : DIET_COPY.remaining
  const consumedLabel = DIET_COPY.describeConsumed(
    formatNumber(caloriesConsumed),
    formatNumber(calorieTarget),
  )
  const dayType = progress.data?.dayType ?? null
  const dayCalorieDelta =
    dayType && macroTarget.data
      ? getDayCalorieDelta(dayType, macroTarget.data.macroTarget)
      : null
  const dayLabel =
    dayType && dayCalorieDelta
      ? DIET_COPY.describeDayType(
          dayType === "TRAINING",
          formatNumber(Math.abs(dayCalorieDelta)),
        )
      : undefined
  const mealStatuses = getMealStatuses({
    meals,
    entries: dayEntries,
    isToday,
    nowInSeconds: getSecondsSinceMidnight(now),
  })

  function toggleMeal(mealId: string) {
    setExpandedMealIds(currentIds => {
      return currentIds.includes(mealId)
        ? currentIds.filter(currentId => {
            return currentId !== mealId
          })
        : [...currentIds, mealId]
    })
  }

  function openAddFood(mealId?: string) {
    router.push({
      pathname: "/diets/add-food",
      params: mealId ? { date: selectedDate, mealId } : { date: selectedDate },
    })
  }

  async function logPlannedMeal(meal: DietMeal) {
    if (!activeDiet) {
      return
    }

    const consumedAt = getConsumedAt({
      date: selectedDate,
      isToday,
      scheduledTimeInSeconds: meal.scheduledTimeInSeconds,
    })

    setLoggingMealId(meal.id)

    try {
      await createEntries.mutateAsync(
        meal.foods.map(food => {
          return {
            foodId: food.foodId,
            amountConsumed: food.amount,
            consumedAt,
            mealId: meal.id,
            dietId: activeDiet.id,
          }
        }),
      )
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      toast.success(
        meal.foods.length === 1
          ? DIET_COPY.describeLoggedFood(meal.foods[0].name)
          : DIET_COPY.describeLoggedMeal(meal.name),
      )
    } catch (error) {
      toast.error(error instanceof Error ? error.message : DIET_COPY.logError)
    } finally {
      setLoggingMealId(null)
    }
  }

  function closeMenu() {
    setIsMenuOpen(false)
  }

  function navigateFromMenu(href: Href) {
    closeMenu()
    router.navigate(href)
  }

  function confirmDeactivate() {
    if (!activeDiet) {
      return
    }

    deactivate.mutate(activeDiet.id, {
      onSuccess: () => {
        return toast.success(DIET_COPY.deactivate.success)
      },
      onError: error => {
        return toast.error(error.message)
      },
    })
    setIsDeactivateOpen(false)
  }

  const mealsPerDay = preference.data?.mealsPerDay ?? 0
  const emptySlots = MEAL_TEMPLATES[mealsPerDay] ?? []
  const hasPreviousDiets = (diets.data ?? []).length > 0

  return {
    suggestion: {
      isVisible: suggestion.hasSuggestion && isToday,
      onPress: suggestion.open,
    },
    suggestionSheet: suggestion.sheet,
    isPending: diet.isPending || preference.isPending,
    error: diet.error ?? preference.error,
    isRefreshing,
    refresh: () => {
      return refetchEnabledQueries(queries)
    },
    hasDiet: activeDiet !== null,
    selectedTab,
    onTabChange: setSelectedTab,
    header: {
      initials: getInitials(me.name ?? "") || "·",
      progress: dailyProgress.progress,
      onAvatarPress: () => {
        router.push("/profile")
      },
      onEdit: activeDiet
        ? () => {
            router.navigate("/diets/edit")
          }
        : undefined,
      onMore: activeDiet
        ? () => {
            setIsMenuOpen(true)
          }
        : undefined,
    },
    budget: {
      dietLabel: DIET_COPY.describeDietLabel(dietName),
      remainingValue,
      remainingLabel,
      consumedLabel,
      progress: calorieTarget > 0 ? caloriesConsumed / calorieTarget : 0,
      isOver,
      dayLabel,
      onOpenTarget: () => {
        router.push("/profile/target")
      },
      accessibilityLabel: DIET_COPY.describeBudget(
        remainingValue,
        remainingLabel,
        consumedLabel,
      ),
    },
    macros: MACROS.map(({ key, colorKey }) => {
      const macro = pickProgress(progress.data, key)
      const consumed = formatNumber(macro?.consumed ?? 0)
      const target = `${formatNumber(macro?.target ?? 0)} g`
      const name = DIET_COPY.macros[key]

      return {
        key,
        name,
        color: colors.progress.macros[colorKey],
        consumedLabel: consumed,
        targetLabel: target,
        progress: macro?.target ? macro.consumed / macro.target : 0,
        accessibilityLabel: DIET_COPY.describeMacro(
          name,
          `${consumed} g`,
          target,
        ),
      }
    }),
    logFoodActions: {
      onLogFood: () => {
        openAddFood()
      },
      onScan: IS_BARCODE_LOOKUP_ENABLED
        ? () => {
            router.push({
              pathname: "/diets/scanner",
              params: { date: selectedDate },
            })
          }
        : undefined,
    },
    days: recentDays.map(day => {
      const date = toApiDate(day)
      const isLogged = (loggedDays.data ?? []).includes(date)

      return {
        date,
        weekDay: capitalize(
          formatInTimezone(day, "EEE").slice(0, WEEK_DAY_LABEL_LENGTH),
        ),
        dayOfMonth: formatInTimezone(day, "d"),
        accessibilityLabel: DIET_COPY.describeDay(
          describeDate(date, date === today),
          isLogged,
        ),
        isSelected: date === selectedDate,
        isLogged,
        onPress: () => {
          setSelectedDate(date)
        },
      }
    }),
    timeline: meals.map(meal => {
      const status = mealStatuses.get(meal.id) ?? "upcoming"
      const orderKey = getEntryOrderKey(selectedDate, meal.id)
      const mealEntries = sortEntriesByOrder(
        dayEntries.filter(entry => {
          return entry.mealId === meal.id
        }),
        entryOrders[orderKey],
      )
      const isLogged = mealEntries.length > 0
      const isExpanded = expandedMealIds.includes(meal.id)
      const plannedCalories = sumPlannedCalories(meal)
      const time = formatClockFromSeconds(meal.scheduledTimeInSeconds)
      const statusLabel = describeMealStatus(
        status,
        plannedCalories,
        mealEntries.length,
      )
      const canLogFromPlan = status === "current" && meal.foods.length > 0

      return {
        id: meal.id,
        name: meal.name,
        time,
        status: statusLabel,
        tone: MEAL_TONES[status],
        icon: pickMealIcon(meal.scheduledTimeInSeconds),
        kcalLabel: formatNumber(sumLoggedCalories(mealEntries)),
        accessibilityLabel: DIET_COPY.describeMealLabel(
          meal.name,
          time,
          statusLabel,
        ),
        planAction: canLogFromPlan
          ? {
              label: DIET_COPY.logFromPlan,
              isLoading: loggingMealId === meal.id,
              onPress: () => {
                return logPlannedMeal(meal)
              },
            }
          : undefined,
        isExpanded: isLogged ? isExpanded : undefined,
        onPress: () => {
          return isLogged ? toggleMeal(meal.id) : openAddFood(meal.id)
        },
        entries: {
          mealName: meal.name,
          entries: mealEntries.map(entry => {
            return {
              id: entry.id,
              name: entry.food.name,
              detail: DIET_COPY.describeEntryDetail(
                formatFoodAmount(entry.amountConsumed, unitSystem),
                formatGrams(entry.macros.proteinsInGrams),
                formatGrams(entry.macros.carbohydratesInGrams),
                formatGrams(entry.macros.fatsInGrams),
              ),
              kcalLabel: formatNumber(entry.macros.calories),
            }
          }),
          onReorder: (from: number, to: number) => {
            const entryIds = mealEntries.map(entry => {
              return entry.id
            })
            const [movedId] = entryIds.splice(from, 1)

            if (!movedId) {
              return
            }

            entryIds.splice(to, 0, movedId)
            setEntryOrder({ orderKey, entryIds })
          },
          onAddFood: () => {
            openAddFood(meal.id)
          },
        },
      }
    }),
    emptyState: {
      description:
        calorieTarget > 0
          ? DIET_COPY.empty.describe(formatNumber(calorieTarget))
          : DIET_COPY.empty.describeWithoutGoal,
      slots: emptySlots.map(slot => {
        return { name: slot.name, time: slot.time }
      }),
      onCreateDiet: () => {
        router.navigate("/diets/new")
      },
      onOpenHistory: hasPreviousDiets
        ? () => {
            router.navigate("/diets/history")
          }
        : undefined,
    },
    menuSheet: {
      isVisible: isMenuOpen,
      title: dietName,
      description: activeDiet
        ? DIET_COPY.menu.describe(
            formatNumber(activeDiet.totalCalories),
            meals.length,
            formatInTimezone(activeDiet.createdAt, "d MMM"),
          )
        : "",
      onClose: closeMenu,
      onEdit: () => {
        navigateFromMenu("/diets/edit")
      },
      onOpenHistory: () => {
        navigateFromMenu("/diets/history")
      },
      onOpenPreferences: () => {
        navigateFromMenu("/profile/preferences")
      },
      onDeactivate: () => {
        setIsDeactivateRequested(true)
        closeMenu()
      },
      onDismiss: () => {
        if (!isDeactivateRequested) {
          return
        }

        setIsDeactivateRequested(false)
        setIsDeactivateOpen(true)
      },
    },
    deactivateSheet: {
      isVisible: isDeactivateOpen,
      onClose: () => {
        setIsDeactivateOpen(false)
      },
      isLoading: deactivate.isPending,
      onConfirm: confirmDeactivate,
    },
  }
}

export type UseDietReturn = ReturnType<typeof useDiet>
