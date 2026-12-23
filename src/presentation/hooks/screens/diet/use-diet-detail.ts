import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { getCalorieGap } from "@/application/adapters/diet"
import { pickProgress } from "@/application/adapters/nutrition"
import { formatInTimezone } from "@/application/helpers/dates/format-in-timezone"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { formatFoodAmount } from "@/application/helpers/units/format-food-amount"
import { useActivateDiet } from "@/application/hooks/data/diet/use-activate-diet"
import { useDeleteDiet } from "@/application/hooks/data/diet/use-delete-diet"
import { useGetDiet } from "@/application/hooks/data/diet/use-get-diet"
import { useGetDietMeals } from "@/application/hooks/data/diet/use-get-diet-meals"
import { useGetNutritionProgress } from "@/application/hooks/data/nutrition/use-get-nutrition-progress"
import { useGetProfile } from "@/application/hooks/data/profile/use-get-profile"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { refetchEnabledQueries } from "@/application/lib/query/refetch-enabled-queries"
import { GOAL_LABELS } from "@/presentation/constants/labels"
import { DIET_DETAIL_COPY } from "@/presentation/copies/screens/diet-detail"
import { pickMealIcon } from "@/presentation/helpers/meals/pick-meal-icon"
import { formatClockFromSeconds } from "@/shared/helpers/dates/format-clock-from-seconds"
import { toast } from "@/shared/lib/toast"

export function useDietDetail() {
  const { id = "" } = useLocalSearchParams<{ id: string }>()
  const { data: me } = useGetMe()
  const profile = useGetProfile(me.id)
  const { unitSystem } = useUnitSystem()
  const diet = useGetDiet(id)
  const dietMeals = useGetDietMeals(id)
  const progress = useGetNutritionProgress(toApiDate(nowInTimezone()))
  const activateDiet = useActivateDiet()
  const deleteDiet = useDeleteDiet()
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [isRemoveOpen, setIsRemoveOpen] = useState(false)

  const selectedDiet = diet.data
  const meals = dietMeals.data ?? []
  const dietName = selectedDiet?.name || DIET_DETAIL_COPY.defaultDietName
  const dietCalories = selectedDiet?.totalCalories ?? 0
  const targetCalories = pickProgress(progress.data, "calories")?.target ?? 0
  const gap = getCalorieGap(dietCalories, targetCalories)
  const hasTarget = targetCalories > 0
  const mealsLabel = DIET_DETAIL_COPY.describeMealsCount(meals.length)

  function activate() {
    if (!selectedDiet) {
      return
    }

    // Optimistic: the diet screen already shows it as active, so leave now and only report failures.
    activateDiet
      .mutateAsync(selectedDiet.id)
      .then(() => {
        return toast.success(DIET_DETAIL_COPY.activated)
      })
      .catch((error: Error) => {
        return toast.error(error.message)
      })
    setIsConfirmOpen(false)
    router.dismissTo("/active-diet")
  }

  async function remove() {
    setIsRemoveOpen(false)

    if (router.canGoBack()) {
      router.back()
    } else {
      router.replace("/active-diet")
    }

    try {
      await deleteDiet.mutateAsync(id)
      toast.success(DIET_DETAIL_COPY.removeConfirm.removed)
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : DIET_DETAIL_COPY.removeConfirm.error,
      )
    }
  }

  function requestActivation() {
    if (hasTarget && gap.isSignificant) {
      setIsConfirmOpen(true)
      return
    }

    activate()
  }

  function describeGapNote() {
    if (!hasTarget || !selectedDiet) {
      return null
    }

    const target = formatNumber(targetCalories)
    const difference = formatNumber(gap.difference)

    if (gap.direction === "below") {
      return {
        tone: "warning" as const,
        text: DIET_DETAIL_COPY.gap.describeBelow(target, difference),
      }
    }
    if (gap.direction === "above") {
      return {
        tone: "warning" as const,
        text: DIET_DETAIL_COPY.gap.describeAbove(target, difference),
      }
    }

    return {
      tone: "within" as const,
      text: DIET_DETAIL_COPY.gap.describeWithin(target),
    }
  }

  return {
    isPending: diet.isPending,
    error: diet.error,
    refresh: () => {
      return refetchEnabledQueries([diet, dietMeals])
    },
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
        meal.foods.reduce((total, food) => {
          return total + food.calories
        }, 0),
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
        foods: meal.foods.map((food, foodIndex) => {
          return {
            key: `${food.foodId}-${foodIndex}`,
            name: food.name,
            meta: DIET_DETAIL_COPY.describeFoodMeta(
              formatFoodAmount(food.amount, unitSystem),
              formatNumber(food.calories),
            ),
          }
        }),
      }
    }),
    isActive: selectedDiet?.isActive ?? false,
    onUse: requestActivation,
    isActivating: activateDiet.isPending,
    onEdit: () => {
      router.navigate("/diets/edit")
    },
    onRemove: () => {
      setIsRemoveOpen(true)
    },
    removeSheet: {
      isVisible: isRemoveOpen,
      isLoading: deleteDiet.isPending,
      onClose: () => {
        setIsRemoveOpen(false)
      },
      onConfirm: remove,
    },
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
        router.navigate({ pathname: "/diets/edit", params: { dietId: id } })
      },
      onClose: () => {
        setIsConfirmOpen(false)
      },
    },
  }
}

export type UseDietDetailReturn = ReturnType<typeof useDietDetail>
