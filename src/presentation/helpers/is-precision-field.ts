import {
  PRECISION_FIELDS,
  PrecisionField,
} from "@/presentation/constants/precision"

export function isPrecisionField(value: unknown): value is PrecisionField {
  return PRECISION_FIELDS.some(field => {
    return field === value
  })
}
