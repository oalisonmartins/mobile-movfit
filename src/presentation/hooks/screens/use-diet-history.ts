import { type UseQueryResult, useQueries } from "@tanstack/react-query"
import { router } from "expo-router"
import type { DietMeal, DietSummary } from "@/domain/types/diet"
import { GetDietMealsService } from "@/infrastructure/http/services/diet/get-diet-meals-service"
import { keys } from "@/infrastructure/lib/query/keys"
import type { PlanFolderSheet } from "@/presentation/components/shared/plan-folder"
import { DIET_HISTORY_COPY } from "@/presentation/copies/screens/diet-history"
import { useDiets } from "@/presentation/hooks/data/diet/use-diets"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { pickMealIcon } from "@/utils/meals/pick-meal-icon"
import { formatNumber } from "@/utils/numbers/format-number"

const toSheets = (meals: DietMeal[]): PlanFolderSheet[] =>
  meals.map(meal => ({
    id: meal.id,
    kind: "icon",
    name: pickMealIcon(meal.scheduledTimeInSeconds),
  }))

const toSheetsByDiet = (results: UseQueryResult<DietMeal[]>[]) =>
  results.map(result => toSheets(result.data ?? []))

const sortByNewest = (diets: DietSummary[]) =>
  [...diets].sort(
    (first, second) => second.createdAt.getTime() - first.createdAt.getTime(),
  )

const openDiet = (dietId: string) =>
  router.navigate({ pathname: "/diet/[id]", params: { id: dietId } })

const useDietHistory = () => {
  const diets = useDiets()
  const allDiets = diets.data ?? []
  const sheetsByDiet = useQueries({
    queries: allDiets.map(diet => ({
      queryKey: keys.diets.meals(diet.id),
      queryFn: () => new GetDietMealsService().execute(diet.id),
    })),
    combine: toSheetsByDiet,
  })
  const sheetsByDietId = new Map(
    allDiets.map((diet, dietIndex) => [diet.id, sheetsByDiet[dietIndex] ?? []]),
  )

  const toFolder = (diet: DietSummary) => {
    const sheets = sheetsByDietId.get(diet.id) ?? []
    const mealsLabel = DIET_HISTORY_COPY.describeMealsCount(sheets.length)

    return {
      id: diet.id,
      name: diet.name || DIET_HISTORY_COPY.defaultDietName,
      value: DIET_HISTORY_COPY.describeCalories(
        formatNumber(diet.totalCalories),
      ),
      sheets,
      macroGrams: {
        proteins: diet.totalProteinsInGrams,
        carbohydrates: diet.totalCarbohydratesInGrams,
        fats: diet.totalFatsInGrams,
      },
      mealsLabel,
      onPress: () => openDiet(diet.id),
    }
  }

  const activeDiet = allDiets.find(diet => diet.isActive)
  const currentFolder = activeDiet ? toFolder(activeDiet) : null

  return {
    isPending: diets.isPending,
    error: diets.error,
    isEmpty: !diets.isPending && allDiets.length === 0,
    onBack: router.back,
    onNewDiet: () => router.navigate("/diet/new"),
    current: currentFolder
      ? {
          ...currentFolder,
          meta: DIET_HISTORY_COPY.describeCurrentMeta(
            currentFolder.mealsLabel,
            formatNumber(currentFolder.macroGrams.proteins),
            formatNumber(currentFolder.macroGrams.carbohydrates),
            formatNumber(currentFolder.macroGrams.fats),
          ),
          activeLabel: DIET_HISTORY_COPY.activeLabel,
          onPress: () => router.navigate("/diet"),
        }
      : null,
    previous: sortByNewest(allDiets.filter(diet => !diet.isActive)).map(
      diet => {
        const folder = toFolder(diet)

        return {
          ...folder,
          meta: DIET_HISTORY_COPY.describePreviousMeta(
            folder.mealsLabel,
            formatInTimezone(diet.createdAt, "d MMM"),
          ),
        }
      },
    ),
    refresh: () => diets.refetch(),
  }
}

export type DietHistoryState = ReturnType<typeof useDietHistory>

export default useDietHistory
