import type { DietInput } from "@/shared/types/diet-input"
import type { DietPortionsInput } from "@/shared/types/diet-portion-plan"

export interface UpdateDietInput {
  dietId: string
  diet: DietInput
}

export interface PreviewDietPortionsInput {
  portions: DietPortionsInput
  signal?: AbortSignal
}
