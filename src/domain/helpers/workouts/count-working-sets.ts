import { SET_TYPE_CATEGORIES } from "@/domain/constants/set-type-categories"
import { SET_TYPES } from "@/shared/enums/workout"

export function countWorkingSets(setTypeIds: string[]) {
  return setTypeIds.filter(typeId => {
    return SET_TYPES.some(type => {
      return type === typeId && SET_TYPE_CATEGORIES[type] === "working"
    })
  }).length
}
