import { WEIGHT_CHANGE_PACES, WeightChangePace } from "@/shared/enums/profile"

export function isWeightChangePace(
  value: string | null,
): value is WeightChangePace {
  return WEIGHT_CHANGE_PACES.some(pace => {
    return pace === value
  })
}
