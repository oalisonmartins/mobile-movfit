export type CalorieGapDirection = "below" | "above" | "within"

export type GetCalorieGapDirectionInput = {
  difference: number
  isSignificant: boolean
}
