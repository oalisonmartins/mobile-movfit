import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"
import type { PlannedMeal, PlannerNutrients } from "@/types/diet-portion-plan"
import { capitalize } from "@/utils/capitalize"
import { joinWithAnd } from "@/utils/join-with-and"
import { formatNumber } from "@/utils/numbers/format-number"

const { mealStatus: COPY } = DIET_EDITOR_COPY

export const CALORIE_TOLERANCE = 0.07
export const MACRO_TOLERANCE = 0.1

const MACRO_KEYS = [
  "proteinsInGrams",
  "carbohydratesInGrams",
  "fatsInGrams",
] as const

export type MealMacroKey = (typeof MACRO_KEYS)[number]

const MISSING_SOURCE_HINTS = [
  "MISSING_PROTEIN_SOURCE",
  "MISSING_CARBOHYDRATE_SOURCE",
  "MISSING_FAT_SOURCE",
] as const

type MissingSourceHint = (typeof MISSING_SOURCE_HINTS)[number]

export const findMissingSourceHint = (plannedMeal: PlannedMeal) =>
  plannedMeal.hints.find((hint): hint is MissingSourceHint =>
    MISSING_SOURCE_HINTS.some(missingSource => missingSource === hint),
  )

const describeCalories = (plannedMeal: PlannedMeal) => {
  const deviation = plannedMeal.fit.deviation.calories

  if (Math.abs(deviation) <= CALORIE_TOLERANCE) return null

  const difference = formatNumber(
    Math.abs(plannedMeal.target.calories - plannedMeal.totals.calories),
  )

  return deviation < 0
    ? COPY.describeMissingCalories(difference)
    : COPY.describeExceededCalories(difference)
}

const describeMacros = (plannedMeal: PlannedMeal) => {
  const missingSource = findMissingSourceHint(plannedMeal)

  if (missingSource) return COPY.missingSource[missingSource]
  if (plannedMeal.hints.includes("FIXED_AMOUNTS_EXCEED_TARGET"))
    return COPY.fixedAmountsExceedTarget

  const { deviation } = plannedMeal.fit
  const [largest] = [...MACRO_KEYS].sort(
    (first, second) => Math.abs(deviation[second]) - Math.abs(deviation[first]),
  )

  if (Math.abs(deviation[largest]) <= MACRO_TOLERANCE) return null

  return deviation[largest] < 0
    ? COPY.missingMacro[largest]
    : COPY.exceededMacro[largest]
}

export const describeMealStatus = (plannedMeal: PlannedMeal) => {
  if (plannedMeal.fit.status === "ON_TARGET")
    return { isOnTarget: true, label: COPY.onTarget }

  const parts = [describeCalories(plannedMeal), describeMacros(plannedMeal)]
    .filter(part => part !== null)
    .join(" · ")

  if (!parts) return { isOnTarget: true, label: COPY.onTarget }

  return { isOnTarget: false, label: capitalize(parts) }
}

export const buildMealMacros = (plannedMeal: PlannedMeal) =>
  MACRO_KEYS.map(key => {
    const target = plannedMeal.target[key]
    const total = plannedMeal.totals[key]
    const deviation = plannedMeal.fit.deviation[key]
    const difference = formatNumber(Math.abs(target - total))
    const isOnTarget = Math.abs(deviation) <= MACRO_TOLERANCE

    return {
      key,
      label: DIET_EDITOR_COPY.macros.labels[key],
      valueLabel: isOnTarget
        ? DIET_EDITOR_COPY.macros.onTarget
        : deviation < 0
          ? DIET_EDITOR_COPY.macros.describeMissing(difference)
          : DIET_EDITOR_COPY.macros.describeExceeded(difference),
      isOnTarget,
      progress: target > 0 ? Math.min(total / target, 1) : 0,
    }
  })

interface RemainingDayMacrosInput {
  dailyTarget: PlannerNutrients
  totals: PlannerNutrients
}

export const describeRemainingDayMacros = ({
  dailyTarget,
  totals,
}: RemainingDayMacrosInput) => {
  const remaining = MACRO_KEYS.map(key => ({
    key,
    grams: Math.round(dailyTarget[key] - totals[key]),
  })).filter(macro => macro.grams > 0)

  if (remaining.length === 0) return null

  return joinWithAnd(
    remaining.map(macro =>
      DIET_EDITOR_COPY.describeGramsOf(
        formatNumber(macro.grams),
        DIET_EDITOR_COPY.dayMacroNames[macro.key],
      ),
    ),
  )
}
