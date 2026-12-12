import { WeightLog } from "@/domain/types/weight"

export type GetWeightChangeInput = {
  history: WeightLog[]
  today: Date
}
