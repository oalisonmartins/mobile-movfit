import { SET_TYPES, type SetType } from "@/domain/enums/workout"

export const isSetType = (typeId: string): typeId is SetType => {
  return SET_TYPES.some(type => type === typeId)
}
