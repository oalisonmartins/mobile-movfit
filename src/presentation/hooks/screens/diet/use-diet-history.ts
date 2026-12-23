import type { UseQueryResult } from "@tanstack/react-query"
import { router } from "expo-router"
import { formatInTimezone } from "@/application/helpers/dates/format-in-timezone"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { useGetDiets } from "@/application/hooks/data/diet/use-get-diets"
import { useGetMealsByDiet } from "@/application/hooks/data/diet/use-get-meals-by-diet"
import { DIET_HISTORY_COPY } from "@/presentation/copies/screens/diet-history"
import { pickMealIcon } from "@/presentation/helpers/meals/pick-meal-icon"
import type { PlanFolderSheet } from "@/shared/components/plan-folder"
import type { DietMeal, DietSummary } from "@/shared/contracts/diet"

function toSheets(meals: DietMeal[]): PlanFolderSheet[] {
  return meals.map(meal => {
    return {
      id: meal.id,
      kind: "icon",
      name: pickMealIcon(meal.scheduledTimeInSeconds),
    }
  })
}

function toSheetsByDiet(results: UseQueryResult<DietMeal[]>[]) {
  return results.map(result => {
    return toSheets(result.data ?? [])
  })
}

function sortByNewest(diets: DietSummary[]) {
  return [...diets].sort((first, second) => {
    return second.createdAt.getTime() - first.createdAt.getTime()
  })
}

function openDiet(dietId: string) {
  router.navigate({ pathname: "/diets/[id]", params: { id: dietId } })
}

export function useDietHistory() {
  const diets = useGetDiets()
  const allDiets = diets.data ?? []
  const sheetsByDiet = useGetMealsByDiet(allDiets, toSheetsByDiet)
  const sheetsByDietId = new Map(
    allDiets.map((diet, dietIndex) => {
      return [diet.id, sheetsByDiet[dietIndex] ?? []]
    }),
  )

  function toFolder(diet: DietSummary) {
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
      onPress: () => {
        openDiet(diet.id)
      },
    }
  }

  const activeDiet = allDiets.find(diet => {
    return diet.isActive
  })
  const currentFolder = activeDiet ? toFolder(activeDiet) : null

  return {
    isPending: diets.isPending,
    error: diets.error,
    isEmpty: !diets.isPending && allDiets.length === 0,
    onBack: router.back,
    onNewDiet: () => {
      router.navigate("/diets/new")
    },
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
          onPress: () => {
            router.navigate("/active-diet")
          },
        }
      : null,
    previous: sortByNewest(
      allDiets.filter(diet => {
        return !diet.isActive
      }),
    ).map(diet => {
      const folder = toFolder(diet)

      return {
        ...folder,
        meta: DIET_HISTORY_COPY.describePreviousMeta(
          folder.mealsLabel,
          formatInTimezone(diet.createdAt, "d MMM"),
        ),
      }
    }),
    refresh: () => {
      return diets.refetch()
    },
  }
}

export type UseDietHistoryReturn = ReturnType<typeof useDietHistory>
