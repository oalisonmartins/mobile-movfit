import { WeightLog } from "@/types/weight"

export type GetWeightChangeInput = {
  history: WeightLog[]
  today: Date
}
