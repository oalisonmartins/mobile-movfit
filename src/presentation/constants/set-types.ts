import {
  SET_TYPE_CATEGORIES,
  SET_TYPES,
  type SetType,
} from "@/application/adapters/workout"
import type { SetTypeCategory, SetTypeOption } from "@/shared/contracts/workout"
import { SET_TYPE_DESCRIPTIONS, SET_TYPE_LABELS } from "./labels"

export const CUSTOM_SET_TYPE_LABEL_MAX_LENGTH = 24 as const

export const CUSTOM_SET_TYPE_DESCRIPTION =
  "Tipo personalizado criado por você" as const

export const SET_TYPE_SHORT_LABELS = {
  WARM_UP: "A",
  FEEDER: "P",
  NORMAL: "",
  DROP_SET: "D",
  FAILURE: "F",
} satisfies Record<SetType, string>

export const CUSTOM_SET_TYPE_CATEGORY = "technique" satisfies SetTypeCategory

export const DEFAULT_SET_TYPE_OPTIONS = SET_TYPES.map(type => {
  return {
    id: type,
    label: SET_TYPE_LABELS[type],
    description: SET_TYPE_DESCRIPTIONS[type],
    shortLabel: SET_TYPE_SHORT_LABELS[type],
    category: SET_TYPE_CATEGORIES[type],
    isCustom: false,
  }
}) satisfies SetTypeOption[]
