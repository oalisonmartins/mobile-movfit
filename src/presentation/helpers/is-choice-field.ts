import { PrecisionField } from "@/presentation/constants/precision"

export const CHOICE_FIELDS = [
  "weightChangePace",
  "sweatLevel",
  "trainingStyle",
] satisfies PrecisionField[]

export type ChoiceField = (typeof CHOICE_FIELDS)[number]

export function isChoiceField(field: PrecisionField): field is ChoiceField {
  return CHOICE_FIELDS.some(value => {
    return value === field
  })
}
