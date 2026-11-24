import { formatNumber } from "@/utils/numbers/format-number"

export const formatTick = (value: number): string => {
  return formatNumber(value, 1)
}
