import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { GOAL_LABELS } from "@/constants/labels"
import { DIET_DETAIL_COPY } from "@/copies/screens/diet-detail"
import { useActivateDiet } from "@/hooks/data/diet/use-activate-diet"
import { useDiet } from "@/hooks/data/diet/use-diet"
import { useDietMeals } from "@/hooks/data/diet/use-diet-meals"
import { useNutritionProgress } from "@/hooks/data/nutrition/use-nutrition-progress"
import { useProfile } from "@/hooks/data/profile/use-profile"
import { useMe } from "@/hooks/data/user/use-me"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { refetchEnabledQueries } from "@/lib/query/refetch-enabled-queries"
import { toast } from "@/lib/toast"
import { formatClockFromSeconds } from "@/utils/dates/format-clock-from-seconds"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { getCalorieGap } from "@/utils/diets/get-calorie-gap"
import { pickMealIcon } from "@/utils/meals/pick-meal-icon"
import { formatNumber } from "@/utils/numbers/format-number"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { formatFoodAmount } from "@/utils/units/format-food-amount"

const useDietDetail = () => {
  const { id = "" } = useLocalSearchParams<{ id: string }>()
  const { data: me } = useMe()
  const profile = useProfile(me.id)
  const { unitSystem } = useUnitSystem()
  const diet = useDiet(id)
  const dietMeals = useDietMeals(id)
  const progress = useNutritionProgress(toApiDate(nowInTimezone()))
  const activateDiet = useActivateDiet()
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  const selectedDiet = diet.data
  const meals = dietMeals.data ?? []
  const dietName = selectedDiet?.name || DIET_DETAIL_COPY.defaultDietName
  const dietCalories = selectedDiet?.totalCalories ?? 0
  const targetCalories = pickProgress(progress.data, "calories")?.target ?? 0
  const gap = getCalorieGap(dietCalories, targetCalories)
  const hasTarget = targetCalories > 0
  const mealsLabel = DIET_DETAIL_COPY.describeMealsCount(meals.length)

  const activate = () => {
    if (!selectedDiet) return

    // Optimistic: the diet screen already shows it as active, so leave now and only report failures.
    activateDiet
      .mutateAsync(selectedDiet.id)
      .then(() => toast.success(DIET_DETAIL_COPY.activated))
      .catch((error: Error) => toast.error(error.message))
    setIsConfirmOpen(false)
    router.dismissTo("/diet")
  }

  const requestActivation = () => {
    if (hasTarget && gap.isSignificant) {
      setIsConfirmOpen(true)
      return
    }

    activate()
  }

  const describeGapNote = () => {
    if (!hasTarget || !selectedDiet) return null

    const target = formatNumber(targetCalories)
    const difference = formatNumber(gap.difference)

    if (gap.direction === "below")
      return {
        tone: "warning" as const,
        text: DIET_DETAIL_COPY.gap.describeBelow(target, difference),
      }
    if (gap.direction === "above")
      return {
        tone: "warning" as const,
        text: DIET_DETAIL_COPY.gap.describeAbove(target, difference),
      }

    return {
      tone: "within" as const,
      text: DIET_DETAIL_COPY.gap.describeWithin(target),
    }
  }

  return {
    isPending: diet.isPending,
    error: diet.error,
    refresh: () => refetchEnabledQueries([diet, dietMeals]),
    onBack: router.back,
    title: dietName,
    subtitle: selectedDiet?.isActive
      ? `${DIET_DETAIL_COPY.inUse} · ${mealsLabel}`
      : `${DIET_DETAIL_COPY.describeCreatedAt(
          selectedDiet
            ? formatInTimezone(selectedDiet.createdAt, "d 'de' MMMM")
            : "",
        )} · ${mealsLabel}`,
    summary: {
      caloriesValue: formatNumber(dietCalories),
      caloriesLabel: DIET_DETAIL_COPY.caloriesPerDay,
      macroGrams: {
        proteins: selectedDiet?.totalProteinsInGrams ?? 0,
        carbohydrates: selectedDiet?.totalCarbohydratesInGrams ?? 0,
        fats: selectedDiet?.totalFatsInGrams ?? 0,
      },
      macros: [
        {
          key: "proteins",
          label: DIET_DETAIL_COPY.macros.proteins,
          value: `${formatNumber(selectedDiet?.totalProteinsInGrams ?? 0)} g`,
        },
        {
          key: "carbohydrates",
          label: DIET_DETAIL_COPY.macros.carbohydrates,
          value: `${formatNumber(selectedDiet?.totalCarbohydratesInGrams ?? 0)} g`,
        },
        {
          key: "fats",
          label: DIET_DETAIL_COPY.macros.fats,
          value: `${formatNumber(selectedDiet?.totalFatsInGrams ?? 0)} g`,
        },
      ],
      gapNote: describeGapNote(),
    },
    meals: meals.map(meal => {
      const calories = formatNumber(
        meal.foods.reduce((total, food) => total + food.calories, 0),
      )
      const meta = DIET_DETAIL_COPY.describeMealMeta(
        formatClockFromSeconds(meal.scheduledTimeInSeconds),
        meal.foods.length,
      )

      return {
        id: meal.id,
        name: meal.name,
        meta,
        caloriesLabel: calories,
        kcalUnit: "kcal",
        icon: pickMealIcon(meal.scheduledTimeInSeconds),
        accessibilityLabel: DIET_DETAIL_COPY.describeMealLabel(
          meal.name,
          meta,
          calories,
        ),
        foods: meal.foods.map((food, foodIndex) => ({
          key: `${food.foodId}-${foodIndex}`,
          name: food.name,
          meta: DIET_DETAIL_COPY.describeFoodMeta(
            formatFoodAmount(food.amount, unitSystem),
            formatNumber(food.calories),
          ),
        })),
      }
    }),
    isActive: selectedDiet?.isActive ?? false,
    onUse: requestActivation,
    isActivating: activateDiet.isPending,
    onEdit: () => router.navigate("/diet/edit"),
    confirmSheet: {
      isVisible: isConfirmOpen,
      title: DIET_DETAIL_COPY.confirm.describeTitle(gap.direction === "below"),
      description: profile.data
        ? DIET_DETAIL_COPY.confirm.describeDescriptionWithGoal(
            dietName,
            formatNumber(dietCalories),
            formatNumber(targetCalories),
            GOAL_LABELS[profile.data.goal],
          )
        : DIET_DETAIL_COPY.confirm.describeDescription(
            dietName,
            formatNumber(dietCalories),
            formatNumber(targetCalories),
          ),
      dietCalories: formatNumber(dietCalories),
      targetCalories: formatNumber(targetCalories),
      isActivating: activateDiet.isPending,
      onUseAnyway: activate,
      onAdjust: () => {
        setIsConfirmOpen(false)
        router.navigate({ pathname: "/diet/edit", params: { dietId: id } })
      },
      onClose: () => setIsConfirmOpen(false),
    },
  }
}

export type DietDetailState = ReturnType<typeof useDietDetail>

export default useDietDetail
