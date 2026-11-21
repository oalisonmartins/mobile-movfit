import type { Theme } from "@/constants/theme"
import { SET_TYPES, type SetType } from "@/enums/workout"

const isSetType = (typeId: string): typeId is SetType =>
  SET_TYPES.some(type => type === typeId)

export const getSetTypeBackground = (
  colors: Theme["colors"],
  typeId: string,
) =>
  isSetType(typeId)
    ? colors.workout.setTypeBackground[typeId]
    : colors.workout.setTypeBackground.custom
