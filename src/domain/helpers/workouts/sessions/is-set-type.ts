import { SET_TYPES, type SetType } from "@/shared/enums/workout"

export function isSetType(typeId: string): typeId is SetType {
  return SET_TYPES.some(type => {
    return type === typeId
  })
}
