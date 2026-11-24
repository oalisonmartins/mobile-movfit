import { UUID_PATTERN } from "@/constants/uuid-pattern"

export const isUuid = (value: string) => {
  return UUID_PATTERN.test(value)
}
