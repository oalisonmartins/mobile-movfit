import { isSetType } from "@/application/adapters/workout"
import { Theme } from "@/shared/theme"

export function getSetTypeColor(colors: Theme["colors"], typeId: string) {
  if (isSetType(typeId)) {
    return colors.workout.setType[typeId]
  }

  return colors.workout.setType.custom
}
