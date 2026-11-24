import type { Theme } from "@/constants/theme"
import { isSetType } from "./is-set-type"

export const getSetTypeBackground = (
  colors: Theme["colors"],
  typeId: string,
) => {
  if (isSetType(typeId)) {
    return colors.workout.setTypeBackground[typeId]
  }

  return colors.workout.setTypeBackground.custom
}
