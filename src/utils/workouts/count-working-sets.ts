import { SET_TYPE_CATEGORIES } from "@/constants/set-types"
import { SET_TYPES } from "@/domain/enums/workout"

export const countWorkingSets = (setTypeIds: string[]) => {
  return setTypeIds.filter(typeId =>
    SET_TYPES.some(
      type => type === typeId && SET_TYPE_CATEGORIES[type] === "working",
    ),
  ).length
}
