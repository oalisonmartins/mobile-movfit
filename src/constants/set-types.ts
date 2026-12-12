import { SET_TYPES, type SetType } from "@/domain/enums/workout"
import type { SetTypeCategory, SetTypeOption } from "@/domain/types/set-type"
import { SET_TYPE_DESCRIPTIONS, SET_TYPE_LABELS } from "./labels"

export const DEFAULT_SET_TYPE_ID: SetType = "NORMAL"

export const CUSTOM_SET_TYPE_LABEL_MAX_LENGTH = 24

export const CUSTOM_SET_TYPE_DESCRIPTION = "Tipo personalizado criado por você"

export const SET_TYPE_SHORT_LABELS: Record<SetType, string> = {
  WARM_UP: "A",
  FEEDER: "P",
  NORMAL: "",
  DROP_SET: "D",
  FAILURE: "F",
}

export const SET_TYPE_CATEGORIES: Record<SetType, SetTypeCategory> = {
  WARM_UP: "preparation",
  FEEDER: "preparation",
  NORMAL: "working",
  DROP_SET: "technique",
  FAILURE: "technique",
}

export const CUSTOM_SET_TYPE_CATEGORY: SetTypeCategory = "technique"

export const DEFAULT_SET_TYPE_OPTIONS: SetTypeOption[] = SET_TYPES.map(
  type => ({
    id: type,
    label: SET_TYPE_LABELS[type],
    description: SET_TYPE_DESCRIPTIONS[type],
    shortLabel: SET_TYPE_SHORT_LABELS[type],
    category: SET_TYPE_CATEGORIES[type],
    isCustom: false,
  }),
)
