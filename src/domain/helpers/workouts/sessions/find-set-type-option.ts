import { DEFAULT_SET_TYPE_ID } from "@/domain/constants/default-set-type"
import type { SetTypeOption } from "@/shared/types/set-type"

export function findSetTypeOption(options: SetTypeOption[], typeId: string) {
  const setTypeOption = options.find(option => {
    return option.id === typeId
  })

  if (setTypeOption) {
    return setTypeOption
  }

  return options.find(option => {
    return option.id === DEFAULT_SET_TYPE_ID
  })
}
