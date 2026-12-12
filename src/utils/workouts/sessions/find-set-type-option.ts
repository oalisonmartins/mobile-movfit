import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import type { SetTypeOption } from "@/domain/types/set-type"

export const findSetTypeOption = (options: SetTypeOption[], typeId: string) => {
  const setTypeOption = options.find(option => option.id === typeId)

  if (setTypeOption) {
    return setTypeOption
  }

  return options.find(option => option.id === DEFAULT_SET_TYPE_ID)
}
