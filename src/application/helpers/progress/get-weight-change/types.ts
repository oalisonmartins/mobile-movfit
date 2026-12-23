import { WeightLog } from "@/shared/types/weight"

export type GetWeightChangeInput = {
  history: WeightLog[]
  today: Date
}
