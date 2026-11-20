import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import type { SetTypeOption } from "@/types/set-type"

export const findSetTypeOption = (options: SetTypeOption[], typeId: string) =>
  options.find(option => option.id === typeId) ??
  options.find(option => option.id === DEFAULT_SET_TYPE_ID)
