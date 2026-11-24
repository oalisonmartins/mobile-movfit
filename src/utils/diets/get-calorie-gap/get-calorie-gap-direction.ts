import { CalorieGapDirection, GetCalorieGapDirectionInput } from "./types"

export const getCalorieGapDirection = ({
  difference,
  isSignificant,
}: GetCalorieGapDirectionInput): CalorieGapDirection => {
  if (!isSignificant) {
    return "within"
  }

  if (difference < 0) {
    return "below"
  }

  return "above"
}
