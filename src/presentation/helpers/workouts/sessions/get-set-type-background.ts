import { isSetType } from "@/application/adapters/workout"
import { Theme } from "@/shared/theme"

export function getSetTypeBackground(colors: Theme["colors"], typeId: string) {
  if (isSetType(typeId)) {
    return colors.workout.setTypeBackground[typeId]
  }

  return colors.workout.setTypeBackground.custom
}
