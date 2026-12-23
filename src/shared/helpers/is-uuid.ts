import { UUID_PATTERN } from "@/shared/constants/uuid-pattern"

export function isUuid(value: string) {
  return UUID_PATTERN.test(value)
}
