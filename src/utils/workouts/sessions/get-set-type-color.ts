import type { Theme } from "@/constants/theme"
import { isSetType } from "./is-set-type"

export const getSetTypeColor = (colors: Theme["colors"], typeId: string) => {
  if (isSetType(typeId)) {
    return colors.workout.setType[typeId]
  }

  return colors.workout.setType.custom
}
