import type { Theme } from "@/constants/theme"
import { SET_TYPES, type SetType } from "@/enums/workout"

const isSetType = (typeId: string): typeId is SetType =>
  SET_TYPES.some(type => type === typeId)

export const getSetTypeColor = (colors: Theme["colors"], typeId: string) =>
  isSetType(typeId)
    ? colors.workout.setType[typeId]
    : colors.workout.setType.custom
