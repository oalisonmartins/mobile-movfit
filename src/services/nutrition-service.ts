import { addDays } from "date-fns"
import type { DayType } from "@/enums/macro-target"
import { protectedApi } from "@/lib/axios/protected-api"
import type { NutritionEntry } from "@/types/nutrition-entry"
import type {
  NutritionProgress,
  NutritionProgressItem,
} from "@/types/nutrition-progress"
import { toApiError } from "@/utils/api/to-api-error"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { toApiDate } from "@/utils/dates/to-api-date"

interface NutritionProgressResponse {
  nutritionProgress: NutritionProgressItem[]
  dayType?: DayType | null
}

interface NutritionEntriesResponse {
  nutritionEntries: NutritionEntry[]
}

interface NutritionEntryResponse {
  nutritionEntry: NutritionEntry
}

export interface CreateNutritionEntryInput {
  consumedAt: string
  amountConsumed: number
  foodId: string
  mealId?: string
  dietId?: string
}

const postEntry = async (input: CreateNutritionEntryInput) => {
  const {
    data: { nutritionEntry },
  } = await protectedApi.post<NutritionEntryResponse>(
    "/nutrition-entries/me",
    input,
  )

  return nutritionEntry
}

export const nutritionService = {
  getProgress: async (date: string) => {
    try {
      const {
        data: { nutritionProgress, dayType },
      } = await protectedApi.get<NutritionProgressResponse>(
        "/nutrition-logs/me/progress",
        { params: { date } },
      )

      const progress: NutritionProgress = {
        items: nutritionProgress,
        dayType: dayType ?? null,
      }

      return progress
    } catch (error) {
      throw toApiError(error)
    }
  },
  getEntriesOfDay: async (day: string) => {
    try {
      const {
        data: { nutritionEntries },
      } = await protectedApi.get<NutritionEntriesResponse>(
        "/nutrition-entries/me",
        {
          params: {
            from: day,
            to: toApiDate(addDays(parseApiDate(day), 1)),
          },
        },
      )

      return nutritionEntries.filter(
        entry => toApiDate(new Date(entry.date)) === day,
      )
    } catch (error) {
      throw toApiError(error)
    }
  },
  getLoggedDays: async (from: string, to: string) => {
    try {
      const {
        data: { nutritionEntries },
      } = await protectedApi.get<NutritionEntriesResponse>(
        "/nutrition-entries/me",
        {
          params: {
            from,
            to: toApiDate(addDays(parseApiDate(to), 1)),
          },
        },
      )

      return [
        ...new Set(
          nutritionEntries.map(entry => toApiDate(new Date(entry.date))),
        ),
      ]
    } catch (error) {
      throw toApiError(error)
    }
  },
  createEntry: async (input: CreateNutritionEntryInput) => {
    try {
      return await postEntry(input)
    } catch (error) {
      throw toApiError(error)
    }
  },
  createEntries: async (inputs: CreateNutritionEntryInput[]) => {
    try {
      return await Promise.all(inputs.map(postEntry))
    } catch (error) {
      throw toApiError(error)
    }
  },
}
