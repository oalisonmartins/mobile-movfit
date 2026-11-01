import { SET_TYPES, type SetType } from "@/enums/workout"
import type { SetTypeOption } from "@/types/set-type"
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

export const WORKING_SET_TYPES: SetType[] = ["NORMAL", "DROP_SET", "FAILURE"]

export const DEFAULT_SET_TYPE_OPTIONS: SetTypeOption[] = SET_TYPES.map(type => ({
  id: type,
  label: SET_TYPE_LABELS[type],
  description: SET_TYPE_DESCRIPTIONS[type],
  shortLabel: SET_TYPE_SHORT_LABELS[type],
  isWorkingSet: WORKING_SET_TYPES.includes(type),
  isCustom: false,
}))
